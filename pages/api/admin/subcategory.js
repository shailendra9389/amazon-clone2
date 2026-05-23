import nc from "next-connect";
import db from "../../../utils/db";
import slugify from "slugify";

// import use(auth) middleware...
const handler = nc();

handler.post( async( req, res) => {
    try {
        const { name, parent } = req.body;
        const slug = slugify(name);

        const existing = await db.prisma.subCategory.findFirst({
            where: { OR: [{ name }, { slug }] },
            select: { id: true },
        });
        if (existing) {
            return res
                .status(400)
                .json({
                    message:
                        "SubCategory already exist, Try a different name.",
                });
        }

        await db.prisma.subCategory.create({
            data: {
                name,
                slug,
                parentId: parent,
            },
        });

        const subCategory = await db.prisma.subCategory.findMany({
            orderBy: { updatedAt: "desc" },
        });

        res.json({
            message: `SubCategory ${name} has been created successfully.`,
            subCategory,
        });

        
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

handler.get( async(req, res) => {
    try {
        const { category } = req.query;
        
        if(!category) {
            return res.json([])
        }
        const results = await db.prisma.subCategory.findMany({
            where: { parentId: category },
            select: { id: true, name: true },
            orderBy: { name: "asc" },
        });
        return res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})


export default handler;
