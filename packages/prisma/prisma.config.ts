import type { PrismaConfig } from "prisma";
import "dotenv/config";

export default {
  schema: "./schema.prisma",
} satisfies PrismaConfig;
