import "dotenv/config";

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  clientUrl: process.env.CLIENT_URL ?? "http://localhost:5173",
  clientUrls: (process.env.CLIENT_URL ?? "http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET ?? "change-this-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
  dbConnectionString:
    process.env.DB_CONNECTION_STRING ??
    "Server=.\\SQLEXPRESS;Database=SimplestProject;Trusted_Connection=true;TrustServerCertificate=true;Encrypt=false"
};
