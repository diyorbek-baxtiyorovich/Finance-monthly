import { session } from "grammy";

import type { BotContext } from "../../types/bot-context.js";
import { createInitialSession, type SessionData } from "./session.types.js";

export const sessionMiddleware = session<SessionData, BotContext>({
  initial: createInitialSession,
});
