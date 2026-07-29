import { ArrowDownRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { navItems } from "@/components/landing/landing-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Уфа-Окно, на главную">
        УФА<span>—</span>ОКНО
      </a>
      <nav className="site-nav" aria-label="Основная навигация">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className={cn(buttonVariants({ size: "sm" }), "header-action")} href="#catalog">
        В каталог
        <ArrowDownRight data-icon="inline-end" aria-hidden="true" />
      </a>
    </header>
  );
}
