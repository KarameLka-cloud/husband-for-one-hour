import { Container } from "@/src/shared/ui/container";
import { AccentText } from "@/src/shared/ui/accent-text";
import { CallMasterButton } from "@/src/features/call-master";
import { SITE_PHONE, SITE_PHONE_DISPLAY } from "@/src/shared/config/site";
import styles from "./call-banner.module.css";

export function CallBanner() {
  return (
    <section id="request" className={styles.banner}>
      <Container>
        <div className={styles.card}>
          <h2>
            Не ждите <AccentText>понедельника</AccentText>
          </h2>
          <p>Оставьте заявку — мастер выедет в течение часа.</p>
          <CallMasterButton>Оставить заявку</CallMasterButton>
          <br />
          <a href={`tel:${SITE_PHONE}`} className={styles.phone}>
            {SITE_PHONE_DISPLAY}
          </a>
        </div>
      </Container>
    </section>
  );
}
