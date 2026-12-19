"use client";

import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type HeaderProps = {
  flags: Record<string, boolean>;
};

const contactLink = { href: "#contact-section", label: "Contato" };

export function Header({ flags }: HeaderProps) {
  const selectedSection = useRef<string | null>(null);
  const headerBoundary = useRef<HTMLDivElement>(null);
  const [isPastHeader, setIsPastHeader] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const boundary = headerBoundary.current;
    if (!boundary) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsPastHeader(!entry.isIntersecting);
    });
    observer.observe(boundary);
    return () => observer.disconnect();
  }, []);

  const links = [
    ...(flags.experience ? [{ href: "#experience-section", label: "Experiência" }] : []),
    ...(flags.projects ? [{ href: "#projects-section", label: "Projetos" }] : []),
    { href: "#skills-section", label: "Habilidades" },
    { href: "#about-section", label: "Sobre" },
  ];

  return (
    <Sheet>
      <div
        ref={headerBoundary}
        className="mx-auto min-h-22 w-full max-[850px]:min-h-19 max-[600px]:min-h-18"
      >
        <motion.header
          initial={false}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          className={`${
            isPastHeader
              ? "fixed top-3 left-1/2 min-h-18 z-50 -translate-x-1/2 rounded-full px-5 border border-border/80 bg-background/90 shadow-lg backdrop-blur-sm"
              : "relative z-5"
          } mx-auto grid min-h-18 w-[min(100%-64px,1280px)]
          grid-cols-[1fr_auto_1fr] items-center gap-5
          max-[850px]:min-h-18 max-[850px]:w-[min(100%-40px,680px)] max-[850px]:grid-cols-[1fr_auto]
          max-[600px]:min-h-18 max-[600px]:w-[min(100%-48px,480px)]
          [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-3 [&_a]:focus-visible:outline-ring
          [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-3 [&_button]:focus-visible:outline-ring`}
        >
          <Link
            href="#top"
            className="inline-flex items-baseline justify-self-start text-2xl font-[650] tracking-[-1.6px] text-white max-[600px]:text-[21px]"
            aria-label="1manuelc, início"
          >
            <span>1manuelc</span>
            <b className="font-bold tracking-[-1px] text-primary">&lt;</b>
          </Link>
          <nav
            className="flex items-center gap-1 rounded-full border border-border bg-card p-1 max-[850px]:hidden"
            aria-label="Navegação principal"
          >
            {links.map((link) => (
              <Link
                href={link.href}
                key={link.href}
                className="inline-flex min-h-9 items-center rounded-full px-3 text-sm whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href={contactLink.href}
            className="inline-flex min-h-11 items-center gap-2 justify-self-end rounded-[.875rem] border border-border px-3.5 text-sm transition-colors duration-200 hover:border-accent hover:bg-card max-[850px]:hidden"
          >
            {contactLink.label} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <SheetTrigger asChild>
            <button
              type="button"
              className="hidden size-11 cursor-pointer items-center justify-center rounded-[.875rem] border border-border bg-card text-foreground max-[850px]:inline-flex"
              aria-label="Abrir menu"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </SheetTrigger>
        </motion.header>
      </div>
      <SheetContent
        side="right"
        aria-describedby="mobile-menu-description"
        onCloseAutoFocus={(event) => {
          const sectionId = selectedSection.current;
          if (!sectionId) return;

          event.preventDefault();
          selectedSection.current = null;
          requestAnimationFrame(() => {
            document.getElementById(sectionId)?.focus({ preventScroll: true });
          });
        }}
      >
        <SheetHeader>
          <SheetTitle>Navegação</SheetTitle>
          <SheetDescription id="mobile-menu-description">
            Acesse as seções do portfólio.
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1.5" aria-label="Navegação mobile">
          {[...links, contactLink].map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                className="rounded-[10px] px-3 py-[13px] text-base text-foreground transition-colors hover:bg-[#252630] hover:text-white"
                onClick={() => {
                  selectedSection.current = link.href.slice(1);
                }}
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
