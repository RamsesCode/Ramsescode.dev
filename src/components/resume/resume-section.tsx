import { ArrowUpRight, Download } from "lucide-react";
import { ResumePdfPreview } from "./resume-pdf-preview";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/typography/section-heading";
import { site } from "@/data/site";

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="section resume-section"
      aria-labelledby="resume-heading"
    >
      <Container>
        <SectionHeading
          id="resume-heading"
          number="04"
          label="Resume"
          title="A quick look at my resume."
          description="A preview of the full PDF. Download it for the complete version."
        />
        <ScrollReveal>
          <div className="resume-preview" data-reveal>
            <div className="resume-frame">
              <ResumePdfPreview src={site.resume.path} title="Resume" />
            </div>
            <div className="resume-actions">
              <ButtonLink href={site.resume.path} download>
                <Download size={16} aria-hidden="true" />
                Download PDF
              </ButtonLink>
              <ButtonLink
                href={site.resume.path}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                Open full screen
                <span className="visually-hidden"> (opens in a new tab)</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
