import type { ReactNode } from "react";
import { Button, type ButtonVariant } from "@/src/shared/ui/button";
import { SITE_PHONE } from "@/src/shared/config/site";

interface CallMasterButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

export function CallMasterButton({
  children,
  variant = "primary",
  className,
}: CallMasterButtonProps) {
  return (
    <Button href={`tel:${SITE_PHONE}`} variant={variant} className={className}>
      {children}
    </Button>
  );
}
