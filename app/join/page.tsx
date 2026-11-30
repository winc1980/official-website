import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown, TriangleAlert } from "lucide-react";
import PageHeader from "@/components/page-header";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { LINE_LINK } from "@/components/sns-links";
import { Constitution } from "@/components/join/Constitution";
import { AutumnDiscountCard } from "@/components/join/AutumnDiscountCard";
import { ADMISSION_FEE, AUTUMN_ADMISSION_FEE } from "@/lib/admission-fee";
// 会則の原本は fetch 側の revalidate で定期的に再取得される（ISR）
import { CONSTITUTION_SOURCE_URL, getConstitution } from "@/lib/constitution";

export const metadata: Metadata = {
  title: "入会案内",
  description:
    "早稲田大学公認ITサークルWINCの入会案内です。体験の申し込み方法、会則、入会費の振込先、入会申込書の提出方法をご案内します。",
  alternates: {
    canonical: "/join",
  },
};

const APPLICATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScfK6bjzBVz98HpJs3a-ngNvFGEbu0zcbPLj8OPn-tq75Uyfw/viewform?usp=header";

const STEPS = [
  { id: "rules", num: "01", label: "会則の確認" },
  { id: "account", num: "02", label: "振込先の確認" },
  { id: "payment", num: "03", label: "振り込み" },
  { id: "application", num: "04", label: "入会申込書を提出" },
  { id: "faq", num: "★", label: "よくあるご質問（FAQ）" },
] as const;

const BANK_ACCOUNT = [
  { label: "金融機関名", value: "みずほ銀行" },
  { label: "金融機関コード", value: "0001" },
  { label: "支店名", value: "津田沼支店" },
  { label: "支店コード", value: "334" },
  { label: "預金種目", value: "普通" },
  { label: "口座番号", value: "1993031" },
  { label: "受取人名", value: "ワセタ゛タ゛イカ゛クコンヒ゜ユ－タケンキユウカイＷＩＮＣ" },
];

const FAQS = [
  {
    q: "新歓に参加しなくても、体験、入会はできますか？",
    a: "できます。公式LINEまたはお問い合わせから随時受け付けています。",
  },
  {
    q: "入会費のほかに、年会費は必要ですか？",
    a: "入会した年度の年会費は、入会費に含まれます（会則第二十八条第2項）。翌年度からは年会費をお支払いいただきます。",
  },
  {
    q: "入会する時期によって入会費は変わりますか？",
    a: `10月1日から翌年3月31日までの間に入会する方の入会費は、通常の半額の${AUTUMN_ADMISSION_FEE.toLocaleString("ja-JP")}円です（会則第二十七条第3項）。`,
  },
  {
    q: "会費はどのようなことに使われますか？",
    a: "サークルで必要な備品代、サーバー代、会議室代などに使われます。",
  },
];

const lineLink = LINE_LINK;

const GUTTER =
  "grow-[1] border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed max-lg:hidden [--pattern-fg:var(--foreground)]/10";

function Block({
  id,
  titleEn,
  title,
  num,
  children,
}: {
  id?: string;
  titleEn: string;
  title: string;
  num?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-b border-foreground/10 px-8 py-12 lg:py-16"
    >
      {num ? (
        // 英語ラベルと数字を同じ列に置き、ラベルの中央を数字の中央にそろえる
        <h2 className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 text-2xl lg:text-4xl font-bold mb-8">
          <span className="col-start-1 text-center font-mono font-normal text-sm opacity-60 uppercase">
            {titleEn}
          </span>
          <span className="col-start-1 row-start-2 text-center font-mono text-foreground/30">
            {num}
          </span>
          <span className="col-start-2 row-start-2">{title}</span>
        </h2>
      ) : (
        <h2 className="text-2xl lg:text-4xl font-bold mb-8">
          <span className="block font-mono font-normal text-sm opacity-60 px-1 uppercase">
            {titleEn}
          </span>
          {title}
        </h2>
      )}
      <div className="flex flex-col gap-6 leading-8">{children}</div>
    </section>
  );
}

const textLink = "underline underline-offset-4 hover:text-secondary transition-colors";

export default async function Join() {
  const constitution = await getConstitution();
  return (
    <main className="flex flex-col items-center">
      <PageHeader
        titleJa="入会案内"
        titleEn="join us"
        desc="体験、入会はこちらから"
      />
      <section className="w-full flex flex-col items-center bg-background">
        <div className="w-full max-w-[1440px] flex flex-row items-stretch relative">
          <div className={GUTTER}></div>
          <div className="w-full max-w-7xl">
            <Block titleEn="" title="体験希望の方">
              <p>
                WINCの
                <Link href={lineLink.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                  公式LINE
                </Link>
                を友だち追加し、「見学申し込み」を送ってください。
              </p>
              <Link
                href={lineLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2 border-2 border-foreground px-4 py-2 font-semibold hover:bg-foreground hover:text-background transition-colors"
              >
                {lineLink.renderIcon(20)}
                公式LINEを友だち追加
                <ArrowRight size={18} />
              </Link>
            </Block>

            <Block titleEn="" title="入会希望の方">
              <p>以下の手順で入会手続きを行ってください。</p>
              <ol className="flex flex-col border-t border-foreground/10">
                {STEPS.map(({ id, num, label }) => (
                  <li key={id} className="border-b border-foreground/10">
                    <a
                      href={`#${id}`}
                      className="group flex items-center gap-6 py-3 text-lg lg:text-2xl font-bold hover:text-secondary transition-colors"
                    >
                      <span className="font-mono text-4xl lg:text-5xl font-light text-foreground/20 w-16 lg:w-20 group-hover:text-secondary transition-colors">
                        {num}
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="rules" titleEn="step" num="01" title="会則の確認">
              <p>フォームを提出する前に会則を確認してください。</p>
              <details className="group border-2 border-foreground">
                <summary className="flex items-center justify-between gap-2 p-4 font-semibold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  会則を確認する
                  <ChevronDown className="transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t-2 border-foreground max-h-[700px] overflow-y-auto">
                  <Constitution doc={constitution} />
                </div>
              </details>
              <p className="text-sm opacity-70">
                会則の原本は
                <Link href={CONSTITUTION_SOURCE_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
                  GitHub
                </Link>
                で管理しています。
              </p>
            </Block>

            <Block id="account" titleEn="step" num="02" title="振込先の確認">
              <table className="w-full border-collapse text-sm lg:text-base">
                <tbody>
                  {BANK_ACCOUNT.map(({ label, value }) => (
                    <tr key={label} className="border-y border-foreground/10 even:bg-foreground/[0.03]">
                      <th scope="row" className="w-1/3 py-3 px-4 text-left font-bold whitespace-nowrap">
                        {label}
                      </th>
                      <td className="py-3 px-4 font-mono break-all">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Block>

            <Block id="payment" titleEn="step" num="03" title="振り込み">
              <dl className="flex items-baseline gap-6 border-y border-foreground/10 py-4 px-4">
                <dt className="font-bold">入会費</dt>
                <dd className="text-3xl font-light font-mono">
                  {ADMISSION_FEE.toLocaleString("ja-JP")}
                  <span className="text-base ml-1">円</span>
                </dd>
              </dl>
              <AutumnDiscountCard />
              <p className="text-sm leading-7">
                入会した年度の年会費は、入会費に含まれます。
              </p>
              <div role="alert" className="flex gap-3 border-l-4 border-destructive bg-destructive/5 p-4 text-sm leading-7">
                <TriangleAlert className="shrink-0 text-destructive mt-1" size={20} />
                <div>
                  <p>※ 振込手数料は振込人負担となります。</p>
                  <p>
                    ※ 領収書を写真に撮ってください。インターネットで振り込んだ場合は振り込んだことがわかるスクリーンショットを撮ってください。
                  </p>
                </div>
              </div>
            </Block>

            <Block id="application" titleEn="step" num="04" title="入会申込書の提出">
              <p>
                領収書の画像が用意できたら、以下の振り込み確認フォームを提出してください。このフォームを提出したら、入会手続きは完了です。会費を手渡しされた方は、画像を用意する必要はありません。
              </p>
              <Link href={APPLICATION_FORM_URL} target="_blank" rel="noopener noreferrer" className="w-fit">
                <PrimaryButton>
                  入会申込書を提出する
                  <ArrowRight />
                </PrimaryButton>
              </Link>
            </Block>

            <Block id="faq" titleEn="faq" num="★" title="よくあるご質問">
              <div className="flex flex-col border-t border-foreground/10">
                {FAQS.map(({ q, a }) => (
                  <details key={q} className="group border-b border-foreground/10">
                    <summary className="flex items-center justify-between gap-4 py-4 font-semibold cursor-pointer list-none hover:text-secondary transition-colors [&::-webkit-details-marker]:hidden">
                      <span>
                        <span className="font-mono mr-2">Q.</span>
                        {q}
                      </span>
                      <ChevronDown className="shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="pb-4 pl-6">
                      <span className="font-mono mr-2">A.</span>
                      {a}
                    </p>
                  </details>
                ))}
              </div>
            </Block>
          </div>
          <div className={GUTTER}></div>
        </div>
      </section>
    </main>
  );
}
