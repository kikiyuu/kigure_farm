import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="お問い合わせ"
        description="フォーム送信は未接続です。見た目の大枠のみ用意しています。"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-4 text-sm leading-7 text-muted">
          <p>
            電話：{site.phone}
            <br />
            メール：{site.email}
            <br />
            受付時間：{site.hours}
          </p>
          <p>※ダミー表記です。公開前に差し替えてください。</p>
        </section>

        <form className="space-y-4 rounded-3xl border border-line bg-surface p-6 sm:p-8">
          <label className="block text-sm text-foreground">
            お名前
            <input
              name="name"
              className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 outline-none focus:shadow-[0_0_0_3px_var(--green-soft)]"
            />
          </label>
          <label className="block text-sm text-foreground">
            メールアドレス
            <input
              name="email"
              type="email"
              className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 outline-none focus:shadow-[0_0_0_3px_var(--green-soft)]"
            />
          </label>
          <label className="block text-sm text-foreground">
            お問い合わせ内容
            <textarea
              name="message"
              rows={6}
              className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 outline-none focus:shadow-[0_0_0_3px_var(--green-soft)]"
            />
          </label>
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-full bg-line py-3.5 text-muted"
          >
            送信する（準備中）
          </button>
        </form>
      </div>
    </>
  );
}
