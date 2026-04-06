import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/catalog";
import { formatCurrencyCompact } from "@/utils/format";

interface ProductCardProps {
  product: Product;
  icon: LucideIcon;
  onConfigure: (product: Product) => void;
}

export function ProductCard({ product, icon: Icon, onConfigure }: ProductCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
        <Icon size={22} />
      </div>
      <h3 className="mt-6 text-[1.6rem] font-semibold tracking-tight text-slate-900">
        {product.name}
      </h3>
      <p className="mt-2 min-h-12 text-sm text-slate-500">{product.description}</p>
      <p className="mt-5 text-sm text-slate-500">
        Starting from{" "}
        <span className="text-2xl font-semibold text-slate-900">
          {formatCurrencyCompact(product.price)}
        </span>
        /user/yr
      </p>
      <Button
        className="mt-6 h-11 w-full rounded-2xl bg-sky-600 text-white hover:bg-sky-700"
        onClick={() => onConfigure(product)}
      >
        Configure →
      </Button>
    </div>
  );
}
