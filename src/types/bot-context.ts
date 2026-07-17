import type { Bot, Context, SessionFlavor } from "grammy";

import type { SessionData } from "../bot/sessions/session.types.js";

export type BotContext = Context & SessionFlavor<SessionData>;

export type FinanceBot = Bot<BotContext>;
