"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import {
  ButtonVariant,
  type ButtonVariant as ButtonVariantType,
} from "@/constants/button-variants";

interface ButtonProps {
  variant?: ButtonVariantType;
  type?: "button" | "submit" | "reset";
  children: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  form?: string;
  ariaLabel?: string;
  href?: string;
}

const baseStyles =
  "inline-flex shrink-0 items-center justify-center font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2";

const variantStyles: Record<ButtonVariantType, string> = {


/* 4. SLATE GRADIENT: subtle depth with a top highlight, a more premium feel */
[ButtonVariant.Primary]:
    "min-h-11 w-full rounded-lg bg-gradient-to-b from-slate-600 to-slate-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all duration-200 hover:from-orange-500 hover:to-orange-600 hover:shadow-md hover:shadow-orange-600/25 active:scale-[0.98] active:from-orange-600 active:to-orange-700",

  [ButtonVariant.Secondary]:
    "min-h-11 w-full rounded-lg border border-slate-200 bg-gradient-to-b from-white to-slate-50 px-5 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md active:scale-[0.98] active:from-slate-50 active:to-slate-100",

  [ButtonVariant.Outline]:
    "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-all duration-200 hover:border-slate-600 hover:bg-slate-600 hover:text-white active:scale-[0.98] active:bg-slate-700 active:text-white",

  [ButtonVariant.Danger]:
    "min-h-11 w-full rounded-lg bg-gradient-to-b from-red-500 to-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all duration-200 hover:from-red-600 hover:to-red-700 hover:shadow-md hover:shadow-red-600/25 active:scale-[0.98] active:to-red-800",

  [ButtonVariant.Order]:
    "mt-4 min-h-10 w-full rounded-lg bg-gradient-to-b from-orange-400 to-orange-500 px-4 py-2 text-sm font-bold text-white shadow-md shadow-orange-500/25 ring-1 ring-inset ring-white/25 transition-all duration-200 hover:from-orange-500 hover:to-orange-600 hover:shadow-lg active:scale-[0.98] active:to-orange-700",

  [ButtonVariant.QuantityAction]:
    "h-9 w-9 rounded-md bg-gradient-to-b from-slate-500 to-slate-600 text-base text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all duration-200 hover:from-orange-500 hover:to-orange-600 active:scale-95",

  [ButtonVariant.Quantity]:
    "h-9 min-w-10 rounded-md border border-slate-200 bg-white px-2 text-sm font-medium tabular-nums text-slate-900 shadow-inner",

  [ButtonVariant.Compact]:
    "min-h-9 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-orange-700 active:bg-slate-200",
};

export default function Button({
  variant = ButtonVariant.Primary,
  type = "button",
  children,
  disabled = false,
  onClick,
  className = "",
  form,
  ariaLabel,
  href,
}: ButtonProps) {
  const combinedClassName = `${baseStyles} ${
    variantStyles[variant]
  } ${className} ${
    disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
  }`;

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        onClick={disabled ? (event) => event.preventDefault() : undefined}
        className={combinedClassName}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      form={form}
      aria-label={ariaLabel}
      className={combinedClassName}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
