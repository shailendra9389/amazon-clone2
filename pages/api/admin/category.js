import nc from "next-connect";
import db from "../../../utils/db";
import slugify from "slugify";

// import use(auth) middleware...
const handler = nc();

handler.post( async( req, res) => {
    try {
        const { name } = req.body;
        const slug = slugify(name);

        const existing = await db.prisma.category.findFirst({
            where: { OR: [{ name }, { slug }] },
            select: { id: true },
        });
        if (existing) {
            return res
                .status(400)
                .json({
                    message: "Category already exist, Try a different name.",
                });
        }

        await db.prisma.category.create({
            data: { name, slug },
        });

        const categories = await db.prisma.category.findMany({
            orderBy: { updatedAt: "desc" },
        });

        res.json({
            message: `Category ${name} has been created successfully.`,
            categories,
        });

        
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})


export default handler;
