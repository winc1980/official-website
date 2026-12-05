import Image from "next/image";
import SectionHeading from "./section-heading";
import { sponsors } from "@/lib/sponsors";

export default function Sponsors() {
  return (
    <div className="divide-effect flex flex-col">
      <section className="gsap-trigger border-t border-b border-foreground/10 w-full max-w-7xl py-16 lg:py-32 relative mx-auto">
        <SectionHeading titleEn="Sponsors" titleJa="協賛企業" />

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
