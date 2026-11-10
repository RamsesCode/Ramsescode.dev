import { TypingText } from "@/components/animations/typing-text";
import { Container } from "@/components/layout/container";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionHeading } from "@/components/ui/typography/section-heading";
import { technologies } from "@/data/technologies";

export function TechnologiesSection() {
  return (
    <section
      id="technologies"
      className="section technologies-section"
      aria-labelledby="technologies-heading"
    >
      <Container>
        <SectionHeading
          id="technologies-heading"
          number="06"
          label="Tools & technologies"
          title="Core technologies."
          description="The tools behind this site and my recent projects."
        />
        <ScrollReveal>
          <ul className="technology-grid">
            {technologies.map((technology) => (
              <li key={technology.name} data-reveal>
                <span className="technology-symbol" aria-hidden="true">
                  {technology.symbol}
                </span>
                <div data-typing-group="scroll">
                  <h3>
                    <TypingText>{technology.name}</TypingText>
                  </h3>
                  <p>
                    <TypingText>{technology.detail}</TypingText>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </Container>
    </section>
  );
}
