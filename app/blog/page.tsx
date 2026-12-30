import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { blogPosts } from "@/lib/site";

export const metadata: Metadata = {
  title: "ブログ",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="BLOG"
        title="栽培日記・レシピ"
        description="畑の様子や、きゅうりを使ったレシピを発信予定です。記事は仮データです。"
      />
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <ul className="divide-y divide-line">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block py-8 transition-colors hover:bg-green-soft/30"
              >
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                  <time dateTime={post.date}>{post.date}</time>
                  <span className="rounded-full bg-green-soft px-3 py-1 text-xs text-green-deep">
                    {post.category}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl text-foreground">{post.title}</h2>
                <p className="mt-3 leading-7 text-muted">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
