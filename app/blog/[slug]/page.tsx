import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  return { title: post?.title ?? "ブログ" };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
        <time dateTime={post.date}>{post.date}</time>
        <span className="rounded-full bg-green-soft px-3 py-1 text-xs text-green-deep">
          {post.category}
        </span>
      </div>
      <h1 className="mt-5 font-serif text-3xl leading-snug text-foreground sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-8 leading-8 text-muted">{post.excerpt}</p>
      <p className="mt-6 leading-8 text-muted">
        本文は今後追加します。栽培日記やレシピの本編をここに掲載する想定です。
      </p>
      <Link
        href="/blog"
        className="mt-12 inline-block text-green-deep underline decoration-green/30 underline-offset-4"
      >
        ブログ一覧へ戻る
      </Link>
    </article>
  );
}
