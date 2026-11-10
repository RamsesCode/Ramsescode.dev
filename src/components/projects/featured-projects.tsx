import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/typography/section-heading";
import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { ProjectGrid } from "./project-grid";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-heading"
    >
      <Container>
        <SectionHeading
          id="projects-heading"
          number="02"
          label="Selected work"
          title="Projects I’ve built and led."
          description="Team projects, hackathon builds, and this site. My role is noted on each one."
        />
        <ProjectGrid>
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </ProjectGrid>
      </Container>
    </section>
  );
}
