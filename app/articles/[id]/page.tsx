import { notFound } from "next/navigation";
import { ArticleDetailClient } from "./ArticleDetailClient";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!id) {
    notFound();
  }

  return <ArticleDetailClient id={id} />;
}
