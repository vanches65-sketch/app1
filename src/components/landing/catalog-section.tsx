import { products } from "./landing-data";
import { ProductCard } from "./product-card";

export function CatalogSection() {
  return (
    <section id="catalog" className="catalog-section section-shell">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">02 / ГОТОВЫЕ РЕШЕНИЯ</p>
          <h2>ВЫБЕРИТЕ ОКНО,<br /><span>А НЕ ОЖИДАНИЕ.</span></h2>
        </div>
        <p>
          Окна популярных размеров, которые можно получить быстрее. Цены указаны за конструкцию и начинаются от указанной суммы.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      <p className="catalog-disclaimer">* Точную стоимость с доставкой и монтажом рассчитаем после уточнения адреса и размеров проёма.</p>
    </section>
  );
}
