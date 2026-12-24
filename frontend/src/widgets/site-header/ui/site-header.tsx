import { Container } from "@/src/shared/ui/container";
import { SITE_NAME } from "@/src/shared/config/site";
import { CallMasterButton } from "@/src/features/call-master";
import { NAV_ITEMS } from "../model/navigation";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.bar}>
      <Container className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.dot} aria-hidden="true" />
          {SITE_NAME}
        </div>
        <nav className={styles.links} aria-label="Основная навигация">
          {NAV_ITEMS.map((item) =>
            item.href ? (
              <a key={item.label} href={item.href} className={styles.link}>
                {item.label}
              </a>
            ) : (
              <span
                key={item.label}
                className={styles.linkDisabled}
                aria-disabled="true"
                title="Раздел скоро появится"
              >
                {item.label}
              </span>
            ),
          )}
        </nav>
        <CallMasterButton variant="pill">Вызвать</CallMasterButton>
      </Container>
    </header>
  );
}
