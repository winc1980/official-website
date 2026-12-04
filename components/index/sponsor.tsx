import Image from "next/image";
import SectionHeading from "./section-heading";

// ロゴに表記されている名称の読みで五十音順に並べる。
const sponsors = [
  {
    src: "/affiliates/ktc.png",
    alt: "キャリアチケットカフェ",
    href: "https://cafe.careerticket.jp/",
    width: 2048,
    height: 395,
  },
  {
    src: "/affiliates/gmo-pepabo.svg",
    alt: "GMOペパボ株式会社",
    href: "https://pepabo.com/",
    width: 572,
    height: 132,
  },
  {
    src: "/affiliates/geotra.webp",
    alt: "株式会社GEOTRA",
    href: "https://www.geotra.jp/",
    width: 600,
    height: 211,
  },
  {
    src: "/affiliates/progate.png",
    alt: "Progate",
    href: "https://progate.com/",
    width: 280,
    height: 140,
  },
  {
    src: "/affiliates/ltr.png",
    alt: "レバテックルーキー",
    href: "https://rookie.levtech.jp/",
    width: 859,
    height: 219,
  },
];

export default function Sponsors() {
  return (
    <div className="divide-effect flex flex-col">
      <section className="gsap-trigger border-t border-b border-foreground/10 w-full max-w-7xl py-16 lg:py-32 relative mx-auto">
        <SectionHeading titleEn="Affiliated with" titleJa="スポンサー様" />

        <ul role="list" className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-6 px-6 xl:max-w-6xl">
          {sponsors.map(({ src, alt, href, width, height }) => (
            <li key={src} className="h-24 w-full max-w-60 sm:w-52 xl:w-48">
              <a href={href} className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4">
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  className="h-full w-full object-contain"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
