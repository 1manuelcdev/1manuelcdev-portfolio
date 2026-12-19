"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Card } from "@/components/arc/card/card";
import { CardStack } from "@/components/arc/card-stack/card-stack";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/supabase/services/projects";

type Props = { projects: Project[] };

const arcTheme = `[--surface:var(--card)] [--surface-muted:var(--muted)] [--text-secondary:var(--muted-foreground)]
  [--space-2:.5rem] [--space-3:.75rem] [--leading-body:1.5] [--duration-fast:150ms]
  [--ease-standard:cubic-bezier(.22,1,.36,1)]`;
const projectCard = `h-full [--radius-panel:1.125rem] [--border-strong:var(--ring)] [--shadow-raised:var(--shadow-md)]
  [--space-5:clamp(1rem,2vw,1.5rem)] [--text-lg:1.0625rem] [--text-sm:.875rem] [--duration-standard:200ms] [--duration-instant:100ms]
  [&_[data-slot=arc-card-zoom]]:relative [&_[data-slot=arc-card-zoom]]:h-full
  [&_[data-slot=arc-card-content]]:grid [&_[data-slot=arc-card-content]]:grid-cols-[minmax(0,1fr)_auto]
  [&_[data-slot=arc-card-content]]:items-center [&_[data-slot=arc-card-content]]:gap-x-3
  [&_[data-slot=arc-card-title]]:col-start-1 [&_[data-slot=arc-card-title]]:font-semibold! [&_[data-slot=arc-card-title]]:wrap-anywhere
  [&_[data-slot=arc-card-description]]:line-clamp-2 [&_[data-slot=arc-card-description]]:max-w-[68ch]! [&_[data-slot=arc-card-description]]:wrap-anywhere
  [&_[data-slot=arc-card-footer]]:col-start-2 [&_[data-slot=arc-card-footer]]:m-0!`;
const compactCard = `grid grid-rows-[minmax(8rem,1fr)_auto] [&_[data-slot=arc-card-description]]:col-span-full
  [&_[data-slot=arc-card-footer]]:row-start-1 max-[850px]:[&_[data-slot=arc-card-media]]:aspect-video`;
const featuredCard = `flex flex-col justify-end
  [&_[data-slot=arc-card-media]]:absolute! [&_[data-slot=arc-card-media]]:inset-0
  [&_[data-slot=arc-card-media]]:after:absolute [&_[data-slot=arc-card-media]]:after:inset-0
  [&_[data-slot=arc-card-media]]:after:bg-[image:linear-gradient(180deg,transparent_40%,rgb(0_0_0/.75)_78%,rgb(0_0_0/.96))]
  [&_[data-slot=arc-card-content]]:relative
  [&_[data-slot=arc-card-title]]:text-[clamp(1.25rem,2.6vw,1.75rem)]! [&_[data-slot=arc-card-title]]:text-white
  [&_[data-slot=arc-card-description]]:col-start-1 [&_[data-slot=arc-card-description]]:text-[#eee]!
  [&_[data-slot=arc-card-footer]]:row-[1/span_2] [&_[data-slot=arc-card-footer]]:self-end`;
const mobileStack = `[--accent-strong:var(--accent)] [--focus-outline:var(--ring)] [--font-body:inherit]
  [--shadow-floating:var(--shadow-lg)] [--radius-surface:1.125rem] [--radius-control:.75rem]
  [--space-4:1rem] [--space-5:1.25rem] [--space-6:1.5rem] [--control-height-md:2.75rem] [--text-sm:.875rem]`;
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring";
const navigationButton = `absolute top-1/2 z-1 grid size-11 -translate-y-1/2 cursor-pointer place-items-center
  rounded-full bg-black/75 text-white hover:bg-black ${focusRing}`;

function ProjectCard({
  project,
  featured = false,
  linkWholeCard = true,
}: {
  project: Project;
  featured?: boolean;
  linkWholeCard?: boolean;
}) {
  const { title, description, cover_url: coverUrl, project_url: projectUrl } = project;
  const isGitHub = projectUrl && /^https?:\/\/github\.com(?:\/|$)/i.test(projectUrl);
  const DestinationIcon = isGitHub ? FaGithub : ArrowUpRight;
  const destinationLabel = `Abrir ${title}`;
  const destination = cn(
    "grid place-items-center",
    featured ? "size-11 rounded-full bg-white text-[#101014]" : "size-8 text-foreground",
  );
  const card = (
    <Card
      className={cn(
        projectCard,
        featured ? featuredCard : compactCard,
        featured && linkWholeCard && "min-h-[clamp(24rem,40vw,34rem)] max-[600px]:min-h-[21rem]",
        featured && !linkWholeCard && "min-h-0",
      )}
      title={title}
      description={description}
      media={
        coverUrl ? (
          <Image
            src={coverUrl}
            alt=""
            fill
            sizes={featured ? "(max-width: 850px) 94vw, 66vw" : "(max-width: 600px) 94vw, 42vw"}
            className="object-cover"
          />
        ) : (
          <Code2 className="size-9 text-muted-foreground" aria-hidden="true" />
        )
      }
      action={
        projectUrl &&
        (linkWholeCard ? (
          <span className={destination}>
            <DestinationIcon aria-hidden="true" className="size-5" />
          </span>
        ) : (
          <Link
            href={projectUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={destinationLabel}
            className={cn(destination, focusRing)}
          >
            <DestinationIcon aria-hidden="true" className="size-5" />
          </Link>
        ))
      }
    />
  );

  return projectUrl && linkWholeCard ? (
    <Link
      href={projectUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={destinationLabel}
      className={cn("block h-full rounded-[1.125rem]", focusRing)}
    >
      {card}
    </Link>
  ) : (
    card
  );
}

export function ProjectsSection({ projects }: Props) {
  const [selected, setSelected] = useState(0);
  const [first, second, third, ...remaining] = projects;
  const sideProjects = [second, third].filter((project): project is Project => Boolean(project));
  const featuredProjects = first ? [first, ...remaining] : [];
  const featuredIndex = selected < featuredProjects.length ? selected : 0;
  const featured = featuredProjects[featuredIndex];

  function changeProject(direction: number) {
    setSelected((featuredIndex + direction + featuredProjects.length) % featuredProjects.length);
  }

  return (
    <section
      id="projects-section"
      className={cn(
        "flex scroll-mt-4 flex-col gap-8 py-12 max-[600px]:gap-6 max-[600px]:py-9",
        arcTheme,
      )}
      tabIndex={-1}
      aria-labelledby="projects-heading"
    >
      <div className="flex items-center justify-between gap-5 max-[600px]:items-start">
        <div>
          <h2
            id="projects-heading"
            className="text-[22px] font-[550] tracking-[-.5px] text-foreground max-[600px]:text-[19px]"
          >
            Projetos
          </h2>
          <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
            Alguns trabalhos que transformam ideias em experiências digitais.
          </p>
        </div>
        <Link
          href="https://github.com/1manuelcdev"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-[13px] text-accent hover:text-foreground"
        >
          Ver GitHub <span aria-hidden="true">↗</span>
        </Link>
      </div>
      {featured && (
        <div className="min-[601px]:hidden">
          {projects.length === 1 ? (
            <ProjectCard project={featured} featured />
          ) : (
            <CardStack
              items={projects}
              getKey={(project) => project.id}
              getLabel={(project) => project.title}
              renderCard={(project) => (
                <ProjectCard project={project} featured linkWholeCard={false} />
              )}
              className={mobileStack}
              label="Pilha de projetos"
              navigation={{
                previous: "Anterior",
                next: "Próximo",
                hint: "Deslize para a esquerda para avançar ou para a direita para voltar. Você também pode usar as setas do teclado.",
                describe: (project, number, total) =>
                  project
                    ? `${project.title}, projeto ${number} de ${total}`
                    : "Fim da pilha de projetos.",
              }}
              renderEmpty={(reset) => (
                <button
                  type="button"
                  className={cn(
                    "min-h-11 cursor-pointer rounded-xl border border-border px-4 text-foreground",
                    focusRing,
                  )}
                  onClick={reset}
                >
                  Voltar ao início
                </button>
              )}
            />
          )}
        </div>
      )}
      {featured && (
        <div
          className={cn(
            "hidden gap-4 min-[601px]:grid",
            sideProjects.length > 0 && "min-[851px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
          )}
        >
          <div className="relative isolate">
            <ProjectCard project={featured} featured />
            {featuredProjects.length > 1 && (
              <>
                <p
                  className="absolute end-4 top-4 z-1 rounded-full bg-black/75 px-2.5 py-1 text-xs text-white tabular-nums"
                  role="status"
                >
                  <span className="sr-only">{featured.title}</span>
                  {featuredIndex + 1} / {featuredProjects.length}
                </p>
                <button
                  type="button"
                  aria-label="Projeto anterior"
                  className={cn(navigationButton, "start-3")}
                  onClick={() => changeProject(-1)}
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Próximo projeto"
                  className={cn(navigationButton, "end-3")}
                  onClick={() => changeProject(1)}
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          {sideProjects.length > 0 && (
            <div
              className={cn(
                "grid auto-rows-fr gap-4",
                sideProjects.length > 1 && "min-[601px]:max-[850px]:grid-cols-2",
              )}
            >
              {sideProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
