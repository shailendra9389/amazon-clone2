import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.put(async (req, res) => {
    try {
        const { product_id, style } = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const user = await db.prisma.user.findUnique({
            where: { id: req.user },
            select: { whishlist: true },
        });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }
        const wishlist = Array.isArray(user.whishlist) ? user.whishlist : [];
        const exist = wishlist.find(
            (x) => x?.product == product_id && x?.style == style
        );
        if (exist) {
            return res
                .status(400)
                .json({ message: "Product already exists in your wishlist" });
        }

        const updated = await db.prisma.user.update({
            where: { id: req.user },
            data: {
                whishlist: { set: [...wishlist, { product: product_id, style }] },
            },
        });
        return res.status(200).json({ message: "Product successfully added to your wishlist." });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

export default handler;
