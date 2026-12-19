import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HeroContent as HeroContentType } from "@/lib/supabase/services/hero";

type Props = { content: HeroContentType; showProjects: boolean };

const action = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[.875rem] px-[1.125rem]
  text-[.9375rem] transition duration-200 motion-safe:hover:-translate-y-px
  focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring max-[600px]:w-full`;
const primaryAction = "bg-primary text-primary-foreground hover:bg-primary/90";

export function HeroContent({ content, showProjects }: Props) {
  return (
    <div className="flex w-full max-w-152 flex-col items-start gap-6.5 max-[600px]:gap-5">
      <div className="flex flex-col gap-2">
        <p className="text-[15px] text-muted-foreground">Olá, sou o</p>
        <h1 className="text-[clamp(1.875rem,5.2vw,3.5rem)] leading-[1.04] font-[550] tracking-[-.065em] text-balance wrap-anywhere text-foreground">
          {content.title || "Manuel Carlos"}
        </h1>
        <p className="text-[clamp(.9375rem,1.5vw,1.125rem)] text-muted-foreground">
          Desenvolvedor Fullstack
        </p>
        <p className="mt-2 max-w-[56ch] text-[clamp(.9375rem,1.25vw,1.0625rem)] leading-[1.65] text-pretty text-foreground">
          {content.description ||
            "Construo experiências digitais que unem engenharia, performance e experiência do usuário, com React, Next.js e NestJS."}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 max-[600px]:w-full">
        {showProjects && (
          <Link href="#projects-section" className={cn(action, primaryAction)}>
            Ver projetos <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
        <Link
          href="#contact-section"
          className={cn(
            action,
            showProjects
              ? "border border-border bg-background text-foreground hover:border-accent"
              : primaryAction,
          )}
        >
          <MessageCircle size={16} aria-hidden="true" /> Contate-me
        </Link>
      </div>
      <div className="flex flex-wrap items-center gap-x-4.5 gap-y-2 text-[13px]">
        <span className="inline-flex items-center justify-center gap-2 text-emerald-400">
          <span
            className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d39966] motion-safe:animate-pulse"
            aria-hidden="true"
          />
          Aberto a novas oportunidades
        </span>
        <span className="inline-flex items-center justify-center gap-2 text-muted-foreground">
          <MapPin size={16} aria-hidden="true" />
          Brasil, Remoto
        </span>
      </div>
    </div>
  );
}
