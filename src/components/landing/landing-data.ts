import {
  Clock3,
  ShieldCheck,
  ThermometerSun,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type Benefit = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Product = {
  id: "single-window" | "double-window" | "balcony-block";
  name: string;
  kind: "single" | "double" | "balcony";
  size: string;
  profile: string;
  glazing: string;
  leadTime: string;
  price: string;
  featured?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { href: "#benefits", label: "Преимущества" },
  { href: "#catalog", label: "Каталог" },
  { href: "#faq", label: "Вопросы" },
  { href: "#contacts", label: "Контакты" },
];

export const benefits: Benefit[] = [
  {
    number: "01",
    title: "Теплее дома",
    description:
      "Двухкамерные стеклопакеты удерживают тепло зимой и помогают не перегревать комнату летом.",
    icon: ThermometerSun,
  },
  {
    number: "02",
    title: "Надёжная фурнитура",
    description:
      "Створки открываются мягко, плотно закрываются и рассчитаны на ежедневное использование.",
    icon: Wrench,
  },
  {
    number: "03",
    title: "Без долгого ожидания",
    description:
      "Популярные размеры уже готовы: выберите подходящий вариант и согласуйте доставку.",
    icon: Clock3,
  },
  {
    number: "04",
    title: "С гарантией",
    description:
      "Поможем с доставкой, монтажом и дадим гарантию до 7 лет на конструкцию и установку.",
    icon: ShieldCheck,
  },
];

export const products: Product[] = [
  {
    id: "single-window",
    name: "Одностворчатое",
    kind: "single",
    size: "700 × 1200 мм",
    profile: "ПВХ, 58 мм",
    glazing: "Двухкамерный",
    leadTime: "от 2 дней",
    price: "от 12 900 ₽",
  },
  {
    id: "double-window",
    name: "Двухстворчатое",
    kind: "double",
    size: "1300 × 1400 мм",
    profile: "ПВХ, 70 мм",
    glazing: "Энергосберегающий",
    leadTime: "от 3 дней",
    price: "от 21 900 ₽",
    featured: true,
  },
  {
    id: "balcony-block",
    name: "Балконный блок",
    kind: "balcony",
    size: "Окно + дверь",
    profile: "ПВХ, 70 мм",
    glazing: "Двухкамерный",
    leadTime: "от 5 дней",
    price: "от 38 900 ₽",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Есть ли окна в наличии?",
    answer:
      "Да, в каталоге показаны популярные готовые размеры. Наличие конкретной модели и цвета уточняйте по телефону — мы быстро проверим склад.",
  },
  {
    question: "Входит ли монтаж в цену?",
    answer:
      "Цена в каталоге указана за конструкцию. Доставку, демонтаж старого окна и монтаж рассчитаем отдельно после уточнения адреса и проёма.",
  },
  {
    question: "Можно ли заказать замер?",
    answer:
      "Да. Если готовый размер не подходит, мастер приедет на замер по Уфе и поможет подобрать подходящее решение.",
  },
  {
    question: "Какая гарантия?",
    answer:
      "На конструкции и монтаж действует гарантия до 7 лет. Срок зависит от выбранного профиля, стеклопакета и состава работ.",
  },
  {
    question: "Доставляете ли по Уфе и пригороду?",
    answer:
      "Да, доставляем по Уфе и ближайшему пригороду. Точную стоимость и удобное окно доставки согласуем при заказе.",
  },
];
