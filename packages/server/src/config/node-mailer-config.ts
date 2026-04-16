import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
   service: 'gmail',
   auth: {
      user: Bun.env.EMAIL_USER,
      pass: Bun.env.EMAIL_APP_PASSWORD,
   },
});
