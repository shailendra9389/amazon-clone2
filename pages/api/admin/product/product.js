import nc from "next-connect";
import db from "../../../../utils/db";
import slugify from "slugify";

const handler = nc();

handler.post( async (req, res) => {
    try {
        if(req.body.parent) {
            const parent = await db.prisma.product.findUnique({
                where: { id: req.body.parent },
                select: { id: true, subProducts: true },
            });
            if(!parent) {
                return res.status(400).json({ message: "Parent Product not found!" });
            }

            const newSubProduct = {
                sku: req.body.sku,
                color: req.body.color,
                images: req.body.images,
                sizes: req.body.sizes,
                discount: req.body.discount,
            };

            await db.prisma.product.update({
                where: { id: parent.id },
                data: {
                    subProducts: { push: newSubProduct },
                },
            });

            res.status(200).json({ message: "Product created successfully."});
        } else {
            req.body.slug = slugify(req.body.name);
            await db.prisma.product.create({
                data: {
                    name: req.body.name,
                    description: req.body.description,
                    brand: req.body.brand,
                    details: req.body.details,
                    questions: req.body.questions,
                    slug: req.body.slug,
                    categoryId: req.body.category,
                    subCategories: req.body.subCategories,
                    shipping: Number(req.body.shippingFee || 0),
                    subProducts: [
                        {
                            sku: req.body.sku,
                            color: req.body.color,
                            images: req.body.images,
                            sizes: req.body.sizes,
                            discount: req.body.discount,
                        },
                    ],
                },
            });
            res.status(200).json({ message: "Product created successfully."});
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
});

// handler.get( async (req, res) => {
//     try {
        
//         db.connectDb();
//         const data = await Product.find

//         db.disconnectDb();
//     } catch (error) {
//         res.status(500).json({ message: `error in all product ${error.message }`})
//     }
// })

export default handler;
