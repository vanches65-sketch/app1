import { ArrowUpRight, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Product } from "./landing-data";

type ProductCardProps = {
  product: Product;
};

function WindowDiagram({ kind }: Pick<Product, "kind">) {
  return (
    <div className={cn("window-diagram", `window-diagram-${kind}`)} aria-hidden="true">
      <div className="window-pane pane-one" />
      <div className="window-pane pane-two" />
      <div className="window-pane pane-three" />
      <span className="window-diagram-handle" />
      <span className="window-diagram-dimension">ГОТОВОЕ</span>
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const specifications = [
    ["Размер", product.size],
    ["Профиль", product.profile],
    ["Стеклопакет", product.glazing],
    ["Готовность", product.leadTime],
  ];

  return (
    <Card className={cn("product-card", product.featured && "product-card-featured")}>
      <CardHeader>
        <CardDescription>ГОТОВОЕ РЕШЕНИЕ</CardDescription>
        <CardTitle><h3>{product.name}</h3></CardTitle>
        <CardAction>{product.featured ? <Badge>Выбор для квартиры</Badge> : null}</CardAction>
      </CardHeader>
      <CardContent className="product-card-content">
        <WindowDiagram kind={product.kind} />
        <dl className="product-specifications">
          {specifications.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="product-card-footer">
        <div>
          <span>Цена</span>
          <strong>{product.price}</strong>
        </div>
        <a className={cn(buttonVariants({ variant: "secondary", size: "sm" }))} href="#contacts">
          Узнать наличие
          <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
        </a>
      </CardFooter>
      <p className="product-availability"><Check aria-hidden="true" /> Уточним наличие за 5 минут</p>
    </Card>
  );
}
