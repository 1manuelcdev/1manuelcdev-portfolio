"use client";

import type { Ref } from "react";
import { Slot } from "radix-ui";

import {
  Button as ArcButton,
  type ButtonProps as ArcButtonProps,
} from "@/components/arc/button/button";
import styles from "@/components/arc/button/button.module.css";
import { cn } from "@/lib/utils";

const variants = {
  default: "primary",
  outline: "secondary",
  secondary: "secondary",
  ghost: "ghost",
  destructive: "danger",
  link: "ghost",
} as const;

const sizes = {
  default: "md",
  xs: "sm",
  sm: "sm",
  lg: "lg",
  icon: "sm",
  "icon-xs": "sm",
  "icon-sm": "sm",
  "icon-lg": "lg",
} as const;

type ButtonStyleProps = {
  variant?: keyof typeof variants | null;
  size?: keyof typeof sizes | null;
  className?: string;
};

type ButtonProps = Omit<ArcButtonProps, "variant" | "size"> &
  ButtonStyleProps & {
    asChild?: boolean;
    ref?: Ref<HTMLButtonElement>;
  };

function compatibilityStyles(variant: keyof typeof variants, size: keyof typeof sizes) {
  return cn(
    variant === "outline" && styles.outline,
    variant === "link" && styles.link,
    size !== sizes[size] && styles[size],
  );
}

function buttonVariants({ variant, size, className }: ButtonStyleProps = {}) {
  const resolvedVariant = variant ?? "default";
  const resolvedSize = size ?? "default";
  return cn(
    styles.button,
    styles[variants[resolvedVariant]],
    styles[sizes[resolvedSize]],
    compatibilityStyles(resolvedVariant, resolvedSize),
    className,
  );
}

function Button({ asChild = false, variant, size, className, loading, ...props }: ButtonProps) {
  const resolvedVariant = variant ?? "default";
  const resolvedSize = size ?? "default";
  const metadata = {
    "data-slot": "button",
    "data-variant": resolvedVariant,
    "data-size": resolvedSize,
  };

  if (asChild) {
    const { disabled, onClick, ...slotProps } = props;
    const inactive = disabled || loading;
    return (
      <Slot.Root
        {...metadata}
        {...slotProps}
        className={buttonVariants({ variant, size, className })}
        aria-disabled={inactive || props["aria-disabled"]}
        aria-busy={loading || props["aria-busy"]}
        onClick={inactive ? (event) => event.preventDefault() : onClick}
      />
    );
  }

  return (
    <ArcButton
      {...metadata}
      {...props}
      className={cn(compatibilityStyles(resolvedVariant, resolvedSize), className)}
      size={sizes[resolvedSize]}
      variant={variants[resolvedVariant]}
      loading={loading}
    />
  );
}

export { Button, buttonVariants };
