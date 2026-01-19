import { defineConfig } from "drizzle-kit";
import { config } from "dotenv";

// Load .env.local first (for local dev), fallback to .env
config({ path: [".env.local", ".env"], override: true });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
