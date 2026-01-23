import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: Bun.env.EMAIL_USER,
    pass: Bun.env.EAMAIL_APP_PASSWORD,
  },
});
