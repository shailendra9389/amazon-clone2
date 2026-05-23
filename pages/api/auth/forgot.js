import nc from "next-connect"
import db from "../../../utils/db";
import { passwordResetToken } from "../../../utils/tokens";
import { sendEmail } from "../../../utils/sendEmails";
import { passwordResetTemplate } from "../../../emails/passwordResetTemplate";

const handler = nc();

handler.post( async (req, res) => {
    try{
        if (!db.prisma) {
            return res.status(500).json({ message: "Database not configured." });
        }
        const { email } = req.body;
        if( !email ) {
            return res.status(400).send({ message: "please enter a email."})
        }

        const user = await db.prisma.user.findUnique({ where: { email } });
        if( !user ) {
            return res.status(401).send({ message: "This email does not exist."})
        }
            
        const userId = passwordResetToken({
            id: user.id
        });
        const url = `${process.env.BASE_URL}/auth/reset/${userId}`;

        await sendEmail(email, url, "", "Reset your Password Account", passwordResetTemplate);

        res.send({ message: "Reset Link has been send to your account. please use it for reset your password."})
    } catch(error) {
        res.status(500).send({ message: error.message })
    }
});

export default handler;
