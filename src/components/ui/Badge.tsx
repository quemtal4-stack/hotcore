import type { HTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type BadgeVariant =
  | "default"
  | "promo"
  | "pendente"
  | "preparando"
  | "pronto"
  | "entregue";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default: "bg-gray-100 text-gray-700",
  promo: "bg-hotcore-yellow text-hotcore-dark",
  pendente: "bg-yellow-100 text-yellow-700",
  preparando: "bg-blue-100 text-blue-700",
  pronto: "bg-green-100 text-green-700",
  entregue: "bg-gray-100 text-gray-600",
};

export function Badge({
  children,
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={twMerge(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold",
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
