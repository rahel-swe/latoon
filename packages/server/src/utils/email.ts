import { Resend } from 'resend';

const resend = new Resend(Bun.env.RESEND_API_KEY);

export const sendEmail = async ({
   to,
   subject,
   html,
   from = 'Resend Test <onboarding@resend.dev>',
}: {
   to: string;
   subject: string;
   html: string;
   from?: string;
}) => {
   try {
      const { data } = await resend.emails.send({
         from,
         to,
         subject,
         html,
      });

      return { success: true, id: data?.id };
   } catch (err: any) {
      console.log(err);

      return {
         success: false,
         error: err.message,
      };
   }
};
