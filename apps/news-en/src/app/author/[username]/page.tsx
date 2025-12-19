import { AuthorPage } from "@repo/core/pages/author";
import { authorMetadata } from "@repo/core/seo/author";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return authorMetadata(username);
}

export default async function Page({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <AuthorPage username={username} />;
}
