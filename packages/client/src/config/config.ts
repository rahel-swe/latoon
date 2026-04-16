export const port = process.env.PORT || 3000;

export const host = process.env.NEXT_PUBIC_CLIENT_URL
   ? `https://${process.env.NEXT_PUBLIC_CLIENT_URL}`
   : `http://localhost:${port}`;
