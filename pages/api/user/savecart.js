import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.post(async (req, res) => {
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured.", status: false });
        }

        const cart = Array.isArray(req.body.cart) ? req.body.cart : [];
        const user = await db.prisma.user.findUnique({ where: { id: req.user } });
        if (!user) {
            return res.status(200).json({ message: "cart saved (demo).", status: true });
        }

        const cartTotal = Number(
            cart
                .reduce((total, item) => total + Number(item?.price || 0) * Number(item?.qty || 0), 0)
                .toFixed(2)
        );

        const existingCart = await db.prisma.cart.findFirst({
            where: { userId: req.user },
            orderBy: { updatedAt: "desc" },
        });
        if (existingCart) {
            await db.prisma.cart.delete({ where: { id: existingCart.id } });
        }

        await db.prisma.cart.create({
            data: {
                userId: req.user,
                products: cart,
                cartTotal,
            },
        });

        return res.status(200).json({ message: "cart Items succesfully added.", status: true });
    } catch (error) {
        return res.status(500).json({ message: error.message, status: false });
    }
});

export default handler;
