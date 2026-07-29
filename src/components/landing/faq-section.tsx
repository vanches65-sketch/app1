import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "./landing-data";

export function FaqSection() {
  return (
    <section id="faq" className="faq-section section-shell">
      <div className="faq-heading">
        <p className="eyebrow">03 / ВОПРОСЫ</p>
        <h2>ОТВЕЧАЕМ<br />БЕЗ <span>МЕЛКОГО ШРИФТА.</span></h2>
        <p>Не нашли нужный ответ? Позвоните — подскажем по наличию, монтажу и доставке.</p>
      </div>
      <Accordion className="faq-accordion">
        {faqItems.map((item, index) => (
          <AccordionItem key={item.question} value={`faq-${index}`}>
            <AccordionTrigger>
              <span className="faq-index">0{index + 1}</span>
              {item.question}
            </AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
