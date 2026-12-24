import type { ReactNode } from "react";
import styles from "./section-heading.module.css";

interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
