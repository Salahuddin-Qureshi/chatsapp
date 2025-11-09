import { PrismaClient } from "../generated/prisma/client";

declare global {
  // eslint-disable-next-line no-var, vars-on-top
  var __prisma: PrismaClient | undefined;
}

export const prisma =
  global.__prisma ??
  new PrismaClient({
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma;
}

