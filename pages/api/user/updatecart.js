import nc from "next-connect";
import db from "../../../utils/db";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.post(async (req, res) => {
    try {
        const products = Array.isArray(req.body.products) ? req.body.products : [];
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({ message: error.message, status: false });
    }
});

export default handler;
