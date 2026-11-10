import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TypingText } from "@/components/animations/typing-text";
import { Container } from "@/components/layout/container";
import { SocialLinks } from "@/components/social/social-links";
import { site } from "@/data/site";
import { ContactForm } from "./contact-form";

/** The owner's address stays server-side; visitors reach it through the form. */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-heading"
    >
      <Container>
        <ScrollReveal>
          <div className="contact-panel" data-reveal>
            <div className="contact-content" data-typing-group="scroll">
              <p className="eyebrow">
                <span className="section-number">07</span>{" "}
                <TypingText>Contact</TypingText>
              </p>
              <h2 id="contact-heading">
                <TypingText>Let’s work together.</TypingText>
              </h2>
              <p data-typing-group="scroll">
                <TypingText>
                  Have a role, a project, or a question about my work? Send a message and
                  I’ll get back to you.
                </TypingText>
              </p>
              <SocialLinks />
            </div>
            <div className="contact-form-wrap">
              <ContactForm />
            </div>
          </div>
        </ScrollReveal>
        <p className="resume-status">
          <a href={site.resume.path} target="_blank" rel="noopener noreferrer">
            View my resume (PDF)
            <span className="visually-hidden"> (opens in a new tab)</span>{" "}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </p>
      </Container>
    </section>
  );
}
