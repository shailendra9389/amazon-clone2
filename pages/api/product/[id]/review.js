import nc from "next-connect";
import db from "../../../../utils/db";
import auth from "../../../../middleware/auth";

const handler = nc().use(auth);

handler.put(async (req, res) => {
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const product = await db.prisma.product.findUnique({
            where: { id: req.query.id },
        });
        
        if (product) {
            const reviews = Array.isArray(product.reviews) ? product.reviews : [];
            const rating = Number(req.body.rating || 0);
            const nextReview = {
                reviewBy: req.user,
                review: req.body.review,
                rating,
                size: req.body.size,
                fit: req.body.fit,
                images: req.body.images,
                style: req.body.style,
                updatedAt: new Date().toISOString(),
            };

            const index = reviews.findIndex((x) => x?.reviewBy == req.user);
            if (index >= 0) {
                reviews[index] = { ...reviews[index], ...nextReview };
            } else {
                reviews.push({ ...nextReview, createdAt: new Date().toISOString() });
            }

            const numberReviews = reviews.length;
            const avgRating =
                numberReviews > 0
                    ? reviews.reduce((sum, r) => sum + Number(r?.rating || 0), 0) /
                      numberReviews
                    : 0;

            const updatedProduct = await db.prisma.product.update({
                where: { id: req.query.id },
                data: {
                    reviews,
                    numberReviews,
                    rating: avgRating,
                },
                select: { reviews: true },
            });

            return res.status(200).json({ reviews: (updatedProduct.reviews || []).slice().reverse() });
        }
        return res.status(404).json({ message: "Product not found." });
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
});


export default handler;
