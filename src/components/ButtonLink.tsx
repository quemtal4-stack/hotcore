// src/components/ButtonLink.tsx

import Link, { type LinkProps } from "next/link";
import { type ReactNode } from "react";

type ButtonLinkProps = LinkProps & {
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

export default function ButtonLink({
  children,
  href,
  variant = "solid",
  className = "",
  ...props
}: ButtonLinkProps) {
  const baseClasses =
    "rounded-full px-7 py-4 text-center text-sm font-black uppercase shadow-lg transition";

  const variantClasses = {
    solid: "bg-red-600 text-white hover:bg-red-700",
    outline: "border-2 border-red-600 text-red-700 hover:bg-red-50",
  };

  const finalClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <Link href={href} className={finalClasses} {...props}>
      {children}
    </Link>
  );
}
