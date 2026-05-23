import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.put(async (req, res) => {
    try {
        const { id } = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const user = await db.prisma.user.findUnique({
            where: { id: req.user },
            select: { address: true },
        });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }

        const userAddresses = Array.isArray(user.address) ? user.address : [];
        const addresses = userAddresses.map((a) => ({
            ...a,
            active: a?._id == id,
        }));

        const updated = await db.prisma.user.update({
            where: { id: req.user },
            data: { address: addresses },
            select: { address: true },
        });
        return res.json({ addresses: updated.address });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

handler.delete(async (req, res) => {
    try {
        const { id } = req.body;
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const user = await db.prisma.user.findUnique({
            where: { id: req.user },
            select: { address: true },
        });
        if (!user) {
            return res.status(401).json({ message: "Not signed in." });
        }

        const userAddresses = Array.isArray(user.address) ? user.address : [];
        let addresses = userAddresses.filter((a) => a?._id != id);
        if (addresses.length > 0 && !addresses.some((a) => a?.active)) {
            addresses = addresses.map((a, idx) => ({ ...a, active: idx === 0 }));
        }

        const updated = await db.prisma.user.update({
            where: { id: req.user },
            data: { address: addresses },
            select: { address: true },
        });

        return res.json({ addresses: updated.address });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

export default handler;
