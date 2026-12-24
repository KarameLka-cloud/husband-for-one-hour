import styles from "./ambient-orbs.module.css";

export function AmbientOrbs() {
  return (
    <>
      <div className={`${styles.orb} ${styles.orb1}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orb2}`} aria-hidden="true" />
    </>
  );
}
