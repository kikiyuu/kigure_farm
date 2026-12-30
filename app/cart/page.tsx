import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "カート・ご注文",
};

export default function CartPage() {
  return (
    <>
      <PageHero
        eyebrow="CART"
        title="カート・ご注文"
        description="ゲスト購入フォームの大枠です。注文確定ボタンは準備中のため非活性にしています。"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-foreground">カート内容（仮）</h2>
          <p className="mt-4 leading-7 text-muted">
            まだ商品が入っていません。商品ページから追加できるようになる予定です。
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block text-green-deep underline decoration-green/30 underline-offset-4"
          >
            商品一覧を見る
          </Link>

          <div className="mt-10 border-t border-line pt-6 text-sm leading-7 text-muted">
            <p>送料：全国一律 ¥{site.shippingFee.toLocaleString("ja-JP")}（クール便想定）</p>
            <p>
              ¥{site.freeShippingThreshold.toLocaleString("ja-JP")}以上で送料無料（沖縄・離島を除く）
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-foreground">ご注文者情報</h2>
          <form className="mt-6 space-y-4">
            <Field label="お名前" name="name" />
            <Field label="郵便番号" name="zip" />
            <Field label="住所" name="address" />
            <Field label="電話番号" name="tel" type="tel" />
            <Field label="メールアドレス" name="email" type="email" />

            <fieldset className="pt-2">
              <legend className="text-sm text-foreground">お支払い方法（表示のみ）</legend>
              <div className="mt-3 space-y-2 text-sm text-muted">
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" defaultChecked disabled />
                  クレジットカード
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" disabled />
                  銀行振込
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" disabled />
                  コンビニ決済
                </label>
              </div>
            </fieldset>

            <button
              type="button"
              disabled
              className="mt-4 w-full cursor-not-allowed rounded-full bg-line py-3.5 text-muted"
            >
              注文を確定する（準備中）
            </button>
          </form>
        </section>
      </div>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block text-sm text-foreground">
      {label}
      <input
        name={name}
        type={type}
        className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-base outline-none transition-shadow focus:shadow-[0_0_0_3px_var(--green-soft)]"
      />
    </label>
  );
}
