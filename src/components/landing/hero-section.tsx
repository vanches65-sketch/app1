import { ArrowDown, ArrowDownRight, Check } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DeskScene } from "./desk-scene";
import { SiteHeader } from "./site-header";

const proofItems = ["до 7 лет гарантии", "доставка по Уфе", "монтаж за 1 день"];

export function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <SiteHeader />
      <div className="hero-copy">
        <p className="eyebrow">ГОТОВЫЕ ОКНА · УФА</p>
        <h1>
          ОКНА,<br />
          <span>КОТОРЫЕ УЖЕ</span><br />
          ЖДУТ ВАС.
        </h1>
        <p className="hero-description">
          Пластиковые окна популярных размеров — уже на складе. Выберите подходящее, а мы привезём и установим.
        </p>
        <a className={cn(buttonVariants({ size: "lg" }), "hero-cta")} href="#catalog">
          Смотреть готовые окна
          <ArrowDownRight data-icon="inline-end" aria-hidden="true" />
        </a>
      </div>
      <DeskScene />
      <ul className="proof-strip" aria-label="Преимущества Уфа-Окно">
        {proofItems.map((item) => (
          <li key={item}>
            <Check aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <a className="scroll-cue" href="#benefits">
        <ArrowDown aria-hidden="true" />
        Листайте ниже
      </a>
    </section>
  );
}
