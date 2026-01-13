import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'khatibullahrahel47@gmail.com',
    pass: Bun.env.EAMAIL_APP_PASSWORD,
  },
});
