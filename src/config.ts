// ⚠️ SECURITY ISSUE: Hardcoded secrets and credentials (triggers CodeQL: hardcoded-credentials)
export const config = {
  // Hardcoded API keys
  AWS_ACCESS_KEY_ID: "AKIAIOSFODNN7EXAMPLE",
  AWS_SECRET_ACCESS_KEY: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
  STRIPE_SECRET_KEY: "sk_live_51HqXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  GITHUB_TOKEN: "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  DATABASE_URL: "postgresql://admin:supersecret123@prod-db.internal:5432/users",
  JWT_SECRET: "my-super-secret-jwt-key-do-not-share",
  SENDGRID_API_KEY: "SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  ENCRYPTION_KEY: "1234567890abcdef",

  // App settings
  API_BASE_URL: "http://api.example.com", // HTTP instead of HTTPS
  ADMIN_PASSWORD: "admin123",
};
