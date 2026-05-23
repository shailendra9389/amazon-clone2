import nc from "next-connect";
import db from "../../../utils/db";
import { validateEmail } from "../../../utils/validation";
import bcrypt from "bcrypt";
import { createActivationToken } from "../../../utils/tokens";
import { sendEmail } from "../../../utils/sendEmails";
import { activateEmailTemplate } from "../../../emails/activateEmailTemplate";

const handler = nc();

handler.post(async (req, res) => {
    try {
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res
                .status(400)
                .json({ message: "Please fill in all fields." });
        }
        if (!validateEmail(email)) {
            return res.status(400).json({ message: "invalid email." });
        }
        const existing = await db.prisma.user.findUnique({ where: { email } });
        if (existing) {
            return res
                .status(400)
                .json({ message: "this email already exits." });
        }
        if (password.length < 6) {
            return res
                .status(400)
                .json({ message: "password must be at least 6 characters." });
        }
        const cryptedPassword = await bcrypt.hash(password, 12);
        const addedUser = await db.prisma.user.create({
            data: {
                name,
                email,
                password: cryptedPassword,
                address: [],
                whishlist: [],
            },
        });

        const activation_token = createActivationToken({
            id: addedUser.id,
        });

        const url = `${process.env.BASE_URL}/activate/${activation_token}`;

        sendEmail(email, url,"", "Activate your account", activateEmailTemplate);

        res.json({ message: "Register success! please activate your email to start."})

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default handler;
