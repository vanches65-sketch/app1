import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const projectRoot = new URL("..", import.meta.url);
const readProjectFile = (path) =>
  readFileSync(new URL(path, projectRoot), "utf8");

test("home page composes the five Ufa-Okno landing sections", () => {
  const page = readProjectFile("src/app/page.tsx");

  assert.match(page, /HeroSection/);
  assert.match(page, /BenefitsSection/);
  assert.match(page, /CatalogSection/);
  assert.match(page, /FaqSection/);
  assert.match(page, /PricingSection/);
  assert.match(page, /SiteFooter/);
});

test("landing content defines the three ready-made window offers", () => {
  const dataPath = new URL("src/components/landing/landing-data.ts", projectRoot);

  assert.equal(existsSync(dataPath), true);

  const data = readFileSync(dataPath, "utf8");
  assert.match(data, /single-window/);
  assert.match(data, /double-window/);
  assert.match(data, /balcony-block/);
});

test("root layout declares the Ufa-Okno language and metadata", () => {
  const layout = readProjectFile("src/app/layout.tsx");

  assert.match(layout, /lang="ru"/);
  assert.match(layout, /Уфа-Окно — готовые пластиковые окна в Уфе/);
});

test("mobile navigation keeps every landing anchor available", () => {
  const styles = readProjectFile("src/app/globals.css");

  assert.match(
    styles,
    /@media \(max-width: 900px\) \{[\s\S]*?\.site-nav \{[\s\S]*?display: flex;/,
  );
});

test("catalog cards expose product names as third-level headings", () => {
  const productCard = readProjectFile("src/components/landing/product-card.tsx");

  assert.match(productCard, /<h3>\{product\.name\}<\/h3>/);
});

test("FAQ composes the installed accordion controls", () => {
  const faqSection = readProjectFile("src/components/landing/faq-section.tsx");

  assert.match(faqSection, /<AccordionTrigger>/);
  assert.match(faqSection, /<AccordionContent>/);
});

test("pricing composes the three subscription plans before the footer", () => {
  const page = readProjectFile("src/app/page.tsx");
  const pricingSection = readProjectFile("src/components/landing/pricing-section.tsx");
  const data = readProjectFile("src/components/landing/landing-data.ts");

  assert.match(page, /<FaqSection \/>\s*<PricingSection \/>\s*<SiteFooter \/>/);
  assert.match(pricingSection, /id="pricing"/);
  assert.match(data, /id: "free"/);
  assert.match(data, /price: "\$10"/);
  assert.match(data, /price: "\$100"/);
});

test("paid pricing links attribute Checkout to the signed-in Clerk user", () => {
  const pricingSection = readProjectFile("src/components/landing/pricing-section.tsx");

  assert.match(pricingSection, /auth\(\)/);
  assert.match(
    pricingSection,
    /href=\{[\s\S]*?"client_reference_id="[\s\S]*?encodeURIComponent\(userId\)[\s\S]*?\}/,
  );
  assert.match(pricingSection, /\/sign-in/);
});
