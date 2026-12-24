import { Container } from "@/src/shared/ui/container";
import { AccentText } from "@/src/shared/ui/accent-text";
import { Button } from "@/src/shared/ui/button";
import { StatCard, HERO_STATS } from "@/src/entities/stat";
import { CallMasterButton } from "@/src/features/call-master";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.live}>Сейчас на смене 8 мастеров</div>
        <h1>
          Мастер приедет
          <br />
          через <AccentText glow>60 минут</AccentText>
        </h1>
        <p>
          Сантехника, электрика и мелкий ремонт. Фиксированные цены, гарантия
          год, приезд по городу за час.
        </p>
        <div className={styles.actions}>
          <CallMasterButton>Жду мастера</CallMasterButton>
          <Button variant="outline" href="#services">
            Прайс-лист
          </Button>
        </div>
        <div className={styles.stats}>
          {HERO_STATS.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
