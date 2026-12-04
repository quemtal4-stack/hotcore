import type { HTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type CardVariant = "default" | "elevated" | "outline";
type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
}

const cardVariants: Record<CardVariant, string> = {
  default: "bg-white shadow-card",
  elevated: "bg-white shadow-hotcore",
  outline: "border border-gray-200 bg-white",
};

const cardPaddings: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

export function Card({
  children,
  variant = "default",
  padding = "md",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={twMerge(
        "rounded-hotcore",
        cardVariants[variant],
        cardPaddings[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
