import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.put(async (req, res) => {
    try {
        const {id} = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        if (!id) {
            return res.status(400).json({ message: "Missing order id." });
        }

        const result = await db.prisma.order.update({
            where: { id },
            data: { isPaid: true, paidAt: new Date() },
        });
        return res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
