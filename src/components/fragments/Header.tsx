import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/fragments/ThemeToggle";

export function Header() {
  return (
    <header
      className="mx-auto grid min-h-22 w-[min(100%-64px,1280px)] grid-cols-[1fr_auto] items-center gap-3
        max-[850px]:min-h-19 max-[850px]:w-[min(100%-40px,680px)]
        max-[600px]:min-h-18 max-[600px]:w-[min(100%-48px,480px)]
        [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-3 [&_a]:focus-visible:outline-ring"
    >
      <Link
        href="#top"
        className="inline-flex items-baseline justify-self-start text-[22px] font-[650] tracking-[-1.4px] text-foreground max-[600px]:text-[19px]"
        aria-label="1manuelc, início"
      >
        <span>1manuelc</span>
        <b className="font-bold tracking-[-1px] text-primary">&lt;</b>
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link
          href="#contact-section"
          className="inline-flex min-h-11 items-center gap-2 justify-self-end rounded-[.875rem] border border-border px-3.5 text-[13px] transition-colors duration-200 hover:border-accent hover:bg-card"
        >
          Contato <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
