import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";
import bcrypt from "bcrypt";

const handler = nc().use(auth);

handler.put(async (req, res) => {
    try {
        const { current_password, new_password } = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const user = await db.prisma.user.findUnique({ where: { id: req.user } });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }
        if (!new_password || new_password.length < 6) {
            return res
                .status(400)
                .json({ message: "password must be at least 6 characters." });
        }
        const crypted_password = await bcrypt.hash(new_password, 12);
        // if user login with social media
        if (!user.password) {
            await db.prisma.user.update({
                where: { id: req.user },
                data: { password: crypted_password },
            });
            return res
                .status(200)
                .json({
                    message:
                        "we noticed that you are using a social login, so we added a password to login in the future.",
                });
        }
        const isMatch = await bcrypt.compare(current_password || "", user.password);
        if (!isMatch) {
            return res
                .status(400)
                .json({ message: "current password is wrong!" });
        }

        await db.prisma.user.update({
            where: { id: req.user },
            data: { password: crypted_password },
        });
        return res
            .status(200)
            .json({ message: "Password has been changes successfully." });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
