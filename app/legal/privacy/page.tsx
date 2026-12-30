import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="LEGAL" title="プライバシーポリシー" />
      <div className="mx-auto max-w-3xl space-y-8 px-5 py-16 leading-8 text-muted sm:px-8">
        <p>
          {site.name}
          は、お客様の個人情報を適切に取り扱います。本ページは仮文言です。公開前に正式な内容へ差し替えてください。
        </p>
        <section>
          <h2 className="font-serif text-xl text-foreground">取得する情報</h2>
          <p className="mt-3">
            お問い合わせ・ご注文時にお名前、住所、電話番号、メールアドレス等を取得する場合があります。
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-foreground">利用目的</h2>
          <p className="mt-3">
            商品の発送、お問い合わせ対応、サービス改善のために利用します。
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-foreground">お問い合わせ</h2>
          <p className="mt-3">{site.email}</p>
        </section>
      </div>
    </>
  );
}
