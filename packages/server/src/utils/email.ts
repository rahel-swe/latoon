import { transporter } from '../config/node-mailer-config';

export const sendEmail = async ({
  to,
  subject,
  html,
  from = 'Latoon <no-reply@latoon.com>',
}: {
  to: string;
  subject: string;
  html: string;
  from?: string;
}) => {
  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      html,
    });

    return { success: true, id: info.messageId };
  } catch (err: any) {
    console.log(err);

    return {
      success: false,
      error: err.message,
    };
  }
};
