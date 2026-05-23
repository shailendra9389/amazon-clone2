import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.post(async (req, res) => {
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const { coupon } = req.body;
        const user = await db.prisma.user.findUnique({ where: { id: req.user } });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }
        const checkCoupon = await db.prisma.coupon.findUnique({ where: { coupon } });
        if (checkCoupon == null) {
            return res.status(400).json({ message: "Invalid Coupon." });
        }
        const cart = await db.prisma.cart.findFirst({
            where: { userId: req.user },
            orderBy: { updatedAt: "desc" },
        });
        if (!cart || typeof cart.cartTotal !== "number") {
            return res.status(400).json({ message: "Cart not found." });
        }

        const totalAfterDiscount = Number(
            (cart.cartTotal - (cart.cartTotal * checkCoupon.discount) / 100).toFixed(2)
        );

        await db.prisma.cart.update({
            where: { id: cart.id },
            data: { totalAfterDiscount },
        });

        return res.json({ totalAfterDiscount, discount: checkCoupon.discount });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
