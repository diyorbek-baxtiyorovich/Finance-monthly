import { Bot } from "grammy";

import type { BotContext } from "../types/bot-context.js";
import { env } from "./env.js";

export const bot = new Bot<BotContext>(env.BOT_TOKEN);
