import { ArrowUpRight, Code2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TypingText } from "@/components/animations/typing-text";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";

export function AboutSection() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <ScrollReveal>
        <Container className="about-grid">
          <div data-typing-group="scroll" data-reveal>
            <p className="eyebrow">
              <span className="section-number">05</span> <TypingText>About</TypingText>
            </p>
            <h2 id="about-heading">
              <TypingText>Engineering with the user in mind.</TypingText>
              <br />
              <span className="text-muted">
                <TypingText>Built to be used.</TypingText>
              </span>
            </h2>
            <p className="about-copy" data-typing-group="scroll">
              <TypingText>
                I’m Ramses, a full stack software engineer. I care about the details that
                make software reliable and easy to use.
              </TypingText>
            </p>
            <p className="about-copy" data-typing-group="scroll">
              <TypingText>
                This site collects the projects I’ve built and led, the work I’m proud of,
                and the ideas I’m exploring next.
              </TypingText>
            </p>
            <ButtonLink href="#contact" variant="text">
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="about-note" data-reveal>
            <div className="about-note-top">
              <Code2 size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="mono-label">HOW I WORK</span>
            </div>
            <ol className="principle-list">
              <li>
                <span>01</span>Clarity first.
              </li>
              <li>
                <span>02</span>Built to last.
              </li>
              <li>
                <span>03</span>Accessible by default.
              </li>
            </ol>
            <div className="about-note-bottom">
              <span className="status-dot" />
              <span>Always learning.</span>
            </div>
          </div>
        </Container>
      </ScrollReveal>
    </section>
  );
}
