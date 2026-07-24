import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import { Container } from "@/components/layout/container";
import { createMetadata } from "@/lib/metadata";

type Frontmatter = {
  title: string;
  description: string;
  publishedAt: string;
};

const noteSlug = "what-a-portfolio-should-prove";

async function getNote() {
  const source = await readFile(
    path.join(process.cwd(), "content", "notes", `${noteSlug}.mdx`),
    "utf8",
  );
  return compileMDX<Frontmatter>({ source, options: { parseFrontmatter: true } });
}

export function generateStaticParams() {
  return [{ slug: noteSlug }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== noteSlug) return {};
  const note = await getNote();
  return createMetadata({
    title: note.frontmatter.title,
    description: note.frontmatter.description,
    path: `/notes/${slug}`,
  });
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== noteSlug) notFound();
  const note = await getNote();

  return (
    <article className="page-hero">
      <Container className="reading-container">
        <p className="eyebrow">Engineering note · {note.frontmatter.publishedAt}</p>
        <h1 className="page-title">{note.frontmatter.title}</h1>
        <p className="page-intro">{note.frontmatter.description}</p>
        <div className="case-section">{note.content}</div>
      </Container>
    </article>
  );
}
