import { Code2, Lightbulb, ServerCog } from "lucide-react";
import { ExperienceSection } from "@/components/fragments/ExperienceSection";
import { ContactSection } from "@/components/fragments/ContactSection";
import { Footer } from "@/components/fragments/Footer";
import { Header } from "@/components/fragments/Header";
import { Hero } from "@/components/fragments/Hero";
import { ProjectsSection } from "@/components/fragments/ProjectsSection";
import { SectionReveal } from "@/components/fragments/SectionReveal";
import { getFeatureFlags } from "@/lib/supabase/services/feature-flags";
import { getHeroContent } from "@/lib/supabase/services/hero";
import { getProjects } from "@/lib/supabase/services/projects";
import { getExperiences } from "@/lib/supabase/services/experience";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const expertise = [
  {
    Icon: Code2,
    title: "Frontend",
    label: "Interfaces",
    description: "React e Next.js para criar experiências rápidas, acessíveis e responsivas.",
  },
  {
    Icon: ServerCog,
    title: "Backend",
    label: "Plataformas",
    description: "NestJS e APIs bem estruturadas para produtos confiáveis e escaláveis.",
  },
  {
    Icon: Lightbulb,
    title: "Produto",
    label: "Experiência",
    description: "Decisões técnicas guiadas por performance e pelas necessidades de quem usa.",
  },
];
const skills = ["React", "Next.js", "NestJS", "TypeScript"];

async function HeroSection({ showProjects }: { showProjects: boolean }) {
  const supabase = await createClient();
  const content = await getHeroContent(supabase);
  return <Hero content={content} showProjects={showProjects} />;
}

async function ProjectsSectionAsync() {
  const supabase = await createClient();
  const projects = await getProjects(supabase);
  return <ProjectsSection projects={projects} />;
}

async function ExperienceSectionAsync() {
  const supabase = await createClient();
  const experiences = await getExperiences(supabase);
  return <ExperienceSection experiences={experiences} />;
}

export default async function Home() {
  const flags = await getFeatureFlags();
  const hero = await getHeroContent().catch(() => null);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Header />
      <main className="mx-auto w-[min(100%_-_64px,1280px)] max-[850px]:w-[min(100%_-_40px,680px)] max-[600px]:w-[min(100%_-_48px,480px)]">
        <SectionReveal>
          <HeroSection showProjects={Boolean(flags.projects)} />
        </SectionReveal>
        <SectionReveal>
          <section
            className="flex scroll-mt-4 flex-col gap-8 py-12 max-[600px]:gap-6 max-[600px]:py-9"
            id="about-section"
            tabIndex={-1}
          >
            <h2 className="text-[22px] font-[550] tracking-[-.5px] text-foreground max-[600px]:text-[19px]">
              Sobre mim
            </h2>
            <p className="max-w-[708px] text-[15px] leading-[1.75] text-foreground max-[600px]:text-sm">
              Construo experiências digitais que unem engenharia, performance e experiência do
              usuário, com experiência profissional em React, Next.js e NestJS.
            </p>
            <div className="grid grid-cols-3 gap-5 max-[850px]:grid-cols-2 max-[600px]:grid-cols-1">
              {expertise.map(({ Icon, title, label, description }) => (
                <article
                  key={title}
                  className="flex min-w-0 flex-col items-start gap-3 rounded-2xl border border-border bg-card p-5 text-[13px] leading-[1.65] text-card-foreground"
                >
                  <Icon size={28} className="mb-1 text-[#6d73ff]" aria-hidden="true" />
                  <div className="flex w-full items-center justify-between gap-2.5">
                    <h3 className="text-sm font-medium text-foreground">{title}</h3>
                    <span className="text-xs whitespace-nowrap text-muted-foreground">{label}</span>
                  </div>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div
              className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground"
              id="skills-section"
              tabIndex={-1}
            >
              <span>Habilidades</span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    className="rounded-full border border-border px-[11px] py-[5px] text-foreground"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </SectionReveal>
        {flags.experience && (
          <SectionReveal>
            <ExperienceSectionAsync />
          </SectionReveal>
        )}
        {flags.projects && (
          <SectionReveal>
            <ProjectsSectionAsync />
          </SectionReveal>
        )}
        <SectionReveal>
          <ContactSection content={hero} />
        </SectionReveal>
      </main>
      <Footer content={hero} />
    </div>
  );
}
