import nc from "next-connect";
import db from "../../../utils/db";
import bcrypt from "bcrypt";

const handler = nc();

handler.put( async (req, res) => {
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const { userId, password } = req.body;
        if (!userId) {
            return res.status(400).json({ message: "this account doesn't exist." });
        }
        const user = await db.prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return res.status(400).json({ message: "this account doesn't exist." });
        }

        const cryptedPassword = await bcrypt.hash(password, 12);
        await db.prisma.user.update({
            where: { id: userId },
            data: { password: cryptedPassword },
        });

        res.json({ email: user.email, message: "password successfully reset." });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
});

export default handler;
