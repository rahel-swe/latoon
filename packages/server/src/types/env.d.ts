declare module 'bun' {
   interface Env {
      PORT: number;
      DB_URI: string;
      CLIENT_URL: string;
      NODE_ENV: string;
      MONGO_URI: string;
      BETTER_AUTH_SECRET: string;
      BETTER_AUTH_URL: string;
      ARCJET_KEY: string;
      GOOGLE_CLIENT_ID: string;
      GOOGLE_CLIENT_SECRET: string;
      DB_NAME: string;
      SERVER_URL: string;
      RESEND_API_KEY: string;
      EMAIL_APP_PASSWORD: string;
      EMAIL_USER: string;
   }
}
