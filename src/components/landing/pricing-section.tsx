import { ArrowUpRight, Check } from "lucide-react";
import { auth } from "@clerk/nextjs/server";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { plans } from "./landing-data";

export async function PricingSection() {
  const { userId } = await auth();

  return (
    <section id="pricing" className="pricing-section section-shell">
      <div className="pricing-heading">
        <div>
          <p className="eyebrow">04 / ТАРИФЫ</p>
          <h2>ПРОСТОЙ<br /><span>ВЫБОР.</span></h2>
        </div>
        <p>
          Без скрытых платежей: начните бесплатно и расширяйте доступ, когда это понадобится.
        </p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={cn("pricing-card", plan.featured && "pricing-card-featured")}
          >
            <div className="pricing-card-topline">
              <h3>{plan.name}</h3>
              {plan.featured ? <Badge className="pricing-badge">Выгодно</Badge> : null}
            </div>
            <p className="pricing-description">{plan.description}</p>
            <p className="pricing-price">
              <strong>{plan.price}</strong>
              {plan.period ? <span>{plan.period}</span> : null}
            </p>
            <ul className="pricing-features">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "pricing-cta")}
              href={
                plan.id === "free" || plan.href === "#"
                  ? plan.href
                  : userId
                    ? plan.href +
                      (plan.href.includes("?") ? "&" : "?") +
                      "client_reference_id=" +
                      encodeURIComponent(userId)
                    : "/sign-in"
              }
            >
              {plan.cta}
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
      <p className="pricing-disclaimer">
        Цены указаны в долларах США. Оплата проходит через защищённый сервис Stripe.
      </p>
    </section>
  );
}
