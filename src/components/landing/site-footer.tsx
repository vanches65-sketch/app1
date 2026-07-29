import { ArrowUpRight, MapPin, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { navItems } from "./landing-data";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer id="contacts" className="site-footer">
      <div className="footer-topline">
        <p>ГОТОВЫ К ТЁПЛОМУ ДОМУ?</p>
        <a className={cn(buttonVariants({ variant: "secondary", size: "lg" }))} href="#catalog">
          Смотреть каталог
          <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
        </a>
      </div>
      <div className="footer-main">
        <div>
          <a className="footer-wordmark" href="#top">УФА<span>—</span>ОКНО</a>
          <p>Готовые пластиковые окна с доставкой и монтажом по Уфе.</p>
        </div>
        <address>
          <a href="tel:+73472000000"><Phone aria-hidden="true" /> +7 (347) 200-00-00</a>
          <a href="https://maps.google.com/?q=Уфа,+ул.+Менделеева,+137" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> Уфа, ул. Менделеева, 137</a>
          <a href="mailto:hello@ufa-okno.ru">hello@ufa-okno.ru</a>
        </address>
        <nav aria-label="Навигация в подвале">
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Уфа-Окно</p>
        <p>Цены на сайте не являются публичной офертой.</p>
      </div>
    </footer>
  );
}
