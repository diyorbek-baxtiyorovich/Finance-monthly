import { prisma } from "../../database/prisma.js";

export interface UpsertTelegramUserInput {
  telegramId: number;
  firstName?: string;
  username?: string;
}

export const upsertTelegramUser = async (input: UpsertTelegramUserInput) => {
  return prisma.user.upsert({
    where: {
      telegramId: BigInt(input.telegramId),
    },

    update: {
      firstName: input.firstName ?? null,
      username: input.username ?? null,
    },

    create: {
      telegramId: BigInt(input.telegramId),
      firstName: input.firstName ?? null,
      username: input.username ?? null,
    },
  });
};

export const findUserByTelegramId = async (telegramId: number) => {
  return prisma.user.findUnique({
    where: {
      telegramId: BigInt(telegramId),
    },
  });
};
