import Image from "next/image";
import SectionHeading from "./section-heading";

const sponsors = [
  { src: "/affiliates/gmo-pepabo.svg", alt: "GMOペパボ株式会社", width: 572, height: 132 },
  { src: "/affiliates/progate.png", alt: "Progate株式会社", width: 280, height: 140 },
  { src: "/affiliates/geotra.webp", alt: "GEOTRA", width: 600, height: 211 },
  { src: "/affiliates/ktc.png", alt: "キャリアチケットカフェ", width: 2048, height: 395 },
  { src: "/affiliates/ltr.png", alt: "レバテックルーキー", width: 859, height: 219 },
];

export default function Sponsors() {
  return (
    <div className="divide-effect flex flex-col">
      <section className="gsap-trigger border-t border-b border-foreground/10 w-full max-w-7xl py-16 lg:py-32 relative mx-auto">
        <SectionHeading titleEn="Affiliated with" titleJa="スポンサー様" />

        <ul role="list" className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-6 px-6 xl:max-w-6xl">
          {sponsors.map(({ src, alt, width, height }) => (
            <li key={src} className="h-24 w-full max-w-60 sm:w-52 xl:w-48">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="h-full w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
