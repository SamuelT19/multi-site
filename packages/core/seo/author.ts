import { prisma } from "@repo/prisma";

export async function authorMetadata(username: string) {
  const author = await prisma.author.findUnique({
    where: { username },
  });

  return {
    title: author?.name ?? "Author",
    description: author?.bio ?? "",
  };
}
