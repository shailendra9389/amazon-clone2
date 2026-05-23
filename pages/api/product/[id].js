import nc from "next-connect";
import db from "../../../utils/db";

const handler = nc();

handler.get(async (req, res) => {
    try {
        const id = req.query.id;
        const styleIndex = Number(req.query.style || 0);
        const sizeIndex = Number(req.query.size || 0);

        const product = await db.prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        const subProducts = Array.isArray(product.subProducts)
            ? product.subProducts
            : [];
        const subProduct = subProducts[styleIndex] || subProducts[0];
        const sizes = subProduct?.sizes || [];
        const selectedSize = sizes[sizeIndex] || sizes[0];
        const discount = Number(subProduct?.discount || 0);
        const priceBefore = Number(selectedSize?.price || 0);
        const price =
            discount > 0 ? priceBefore - (priceBefore * discount) / 100 : priceBefore;

        return res.json({
            _id: product.id,
            style: styleIndex,
            name: product.name,
            description: product.description,
            slug: product.slug,
            sku: subProduct?.sku,
            brand: product.brand,
            shipping: product.shipping,
            images: subProduct?.images || [],
            color: subProduct?.color,
            size: selectedSize?.size,
            price,
            priceBefore,
            quantity: selectedSize?.qty,
            category: product.categoryId,
            subCategories: product.subCategories,
            questions: product.questions,
            details: product.details,
            discount,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
