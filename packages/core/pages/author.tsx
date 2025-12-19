import { prisma } from "@repo/prisma";

export async function AuthorPage({ username }: { username: string }) {
  const author = await prisma.author.findUnique({
    where: { username },
  });

  if (!author) return <div>Not found</div>;

  return (
    <div>
      <h1>{author.name}</h1>
      <p>{author.bio}</p>
    </div>
  );
}
