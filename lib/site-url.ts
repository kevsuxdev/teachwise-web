const PRODUCTION_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = PRODUCTION_HOST
  ? `https://${PRODUCTION_HOST}`
  : "http://localhost:3000";
