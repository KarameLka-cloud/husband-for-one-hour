import type { ReactNode } from "react";
import styles from "./accent-text.module.css";

interface AccentTextProps {
  children: ReactNode;
  glow?: boolean;
}

export function AccentText({ children, glow = false }: AccentTextProps) {
  const classes = glow ? `${styles.accent} ${styles.glow}` : styles.accent;

  return <span className={classes}>{children}</span>;
}
