import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.post(async (req, res) => {
    try {
        const {
            products,
            shippingAddress,
            paymentMethod,
            total,
            totalBeforeDiscount,
            couponApplied,
        } = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const user = await db.prisma.user.findUnique({ where: { id: req.user } });
        if (!user) {
            return res.json({ order_id: "ORD-" + Date.now().toString().slice(-8) });
        }

        const newOrder = await db.prisma.order.create({
            data: {
                userId: req.user,
                products: Array.isArray(products) ? products : [],
                shippingAddress: shippingAddress || {},
                paymentMethod: paymentMethod || "",
                total: Number(total || 0),
                totalBeforeDiscount: totalBeforeDiscount ? Number(totalBeforeDiscount) : null,
                couponApplied: couponApplied || null,
            },
            select: { id: true },
        });

        return res.json({ order_id: newOrder.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
