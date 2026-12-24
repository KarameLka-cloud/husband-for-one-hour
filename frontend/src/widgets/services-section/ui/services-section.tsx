import { Container } from "@/src/shared/ui/container";
import { AccentText } from "@/src/shared/ui/accent-text";
import { SectionHeading } from "@/src/shared/ui/section-heading";
import { ServiceCard, SERVICES } from "@/src/entities/service";
import styles from "./services-section.module.css";

export function ServicesSection() {
  return (
    <section id="services" className={styles.section}>
      <Container>
        <SectionHeading
          title={
            <>
              Что мы <AccentText>делаем</AccentText>
            </>
          }
          description="Один мастер — десятки задач. Приезжает со своим инструментом."
        />
        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
