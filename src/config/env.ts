import "dotenv/config";

const botToken = process.env.BOT_TOKEN;
const databaseUrl = process.env.DATABASE_URL;

if (!botToken) {
  throw new Error("BOT_TOKEN topilmadi. .env faylini tekshiring.");
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL topilmadi. .env faylini tekshiring.");
}

export const env = Object.freeze({
  BOT_TOKEN: botToken,
  DATABASE_URL: databaseUrl,
});
