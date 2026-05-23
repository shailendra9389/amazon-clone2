import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.post( async (req, res) => {     
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const { address } = req.body;
        const user = await db.prisma.user.findUnique({ where: { id: req.user } });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }

        const nextAddress = {
            ...(address || {}),
            _id: address?._id || "ADDR-" + Date.now().toString(36),
            active: true,
        };
        const existing = Array.isArray(user.address) ? user.address : [];
        const updated = [nextAddress, ...existing.map((a) => ({ ...a, active: false }))];

        const updatedUser = await db.prisma.user.update({
            where: { id: req.user },
            data: { address: updated },
            select: { address: true },
        });

        res.json({ address: updatedUser.address });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
});

export default handler;
