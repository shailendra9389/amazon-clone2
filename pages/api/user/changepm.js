import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.put(async (req, res) => {
    try {
        const { paymentMethod } = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const user = await db.prisma.user.findUnique({ where: { id: req.user } });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }
        const updated = await db.prisma.user.update({
            where: { id: req.user },
            data: { defaultPaymentMethod: paymentMethod || "" },
            select: { defaultPaymentMethod: true },
        });
        return res.json({ paymentMethod: updated.defaultPaymentMethod });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

export default handler;
