import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}

export async function sendEmail({to, subject, html}: EmailOptions){
    try{
        await transporter.sendMail({
            from: `"HealthHub" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html
        });

    }catch(error){
        throw {status: 500, message: "Failed to send email"}
    }
}