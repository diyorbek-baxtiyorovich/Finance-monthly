import { startApplication } from "./app.js";

startApplication().catch((error: unknown) => {
  console.error("Ilovani ishga tushirishda xatolik yuz berdi:", error);
  process.exit(1);
});
