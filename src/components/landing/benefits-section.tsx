import { benefits } from "./landing-data";

export function BenefitsSection() {
  return (
    <section id="benefits" className="benefits-section section-shell">
      <div className="section-kicker">01 / ПОНЯТНОЕ РЕШЕНИЕ</div>
      <div className="benefits-intro">
        <p className="eyebrow">НЕ НУЖНО ЖДАТЬ</p>
        <h2>
          ВЫБРАЛИ.<br />
          <span>ПРИВЕЗЛИ.</span><br />
          УСТАНОВИЛИ.
        </h2>
      </div>
      <p className="benefits-lead">
        Готовые окна — это быстрый путь к тёплому и тихому дому. Собрали только востребованные размеры и понятные комплектации.
      </p>
      <div className="benefit-notes">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <article key={benefit.number} className="benefit-note">
              <p className="benefit-number">{benefit.number}</p>
              <Icon aria-hidden="true" />
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
