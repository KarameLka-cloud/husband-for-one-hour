import type { Stat } from "../model/types";
import styles from "./stat-card.module.css";

interface StatCardProps {
  stat: Stat;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <div className={styles.card}>
      <b className={styles.value}>{stat.value}</b>
      <span className={styles.label}>{stat.label}</span>
    </div>
  );
}
