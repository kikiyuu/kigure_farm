import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "農園紹介",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT"
        title="きぐれ農園について"
        description="生産者のこだわりと、畑の空気感をお届けします。内容は今後差し替えます。"
      />
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-16 sm:px-8 sm:py-24">
        <section>
          <h2 className="font-serif text-2xl text-foreground">こだわり</h2>
          <p className="mt-4 leading-8 text-muted">
            朝のうちに収穫し、みずみずしさとシャキッとした歯ごたえを大切にしています。
            （仮テキスト）
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-foreground">生産者より</h2>
          <p className="mt-4 leading-8 text-muted">
            直売所で顔を合わせてきたお客様にも、オンラインで同じ安心感をお届けしたいです。
            （仮テキスト）
          </p>
        </section>
      </div>
    </>
  );
}
