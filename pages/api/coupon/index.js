import nc from "next-connect";
import db from "../../../utils/db";

const handler = nc();

handler.post(async (req, res) => {
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const { coupon, startDate, endDate, discount } = req.body;
        const test = await db.prisma.coupon.findUnique({ where: { coupon } });
        if (test) {
            return res.status(400).json({
                message:
                    "this Coupon nam already exists, try with a different name.",
            });
        }
        await db.prisma.coupon.create({
            data: {
            coupon,
            startDate,
            endDate,
            discount: Number(discount),
            },
        });
        return res.json({
            message: "Coupont created successfully",
            coupons: await db.prisma.coupon.findMany({ orderBy: { updatedAt: "desc" } }),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
