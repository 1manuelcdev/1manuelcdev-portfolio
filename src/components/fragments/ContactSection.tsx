import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import type { HeroContent } from "@/lib/supabase/services/hero";

type Props = { content: HeroContent | null };

export function ContactSection({ content }: Props) {
  const links = [
    { label: "GitHub", href: content?.github_url, Icon: FaGithub },
    { label: "LinkedIn", href: content?.linkedin_url, Icon: FaLinkedin },
    { label: "Instagram", href: content?.instagram_url, Icon: FaInstagram },
  ].filter((item): item is typeof item & { href: string } => Boolean(item.href?.trim()));

  return (
    <section
      className="flex flex-col gap-8 py-12 max-[600px]:gap-6 max-[600px]:py-9"
      id="contact-section"
      tabIndex={-1}
    >
      <h2 className="text-[22px] font-[550] tracking-[-.5px] text-foreground max-[600px]:text-[19px]">
        Contato
      </h2>
      <p className="max-w-[708px] text-[15px] leading-[1.75] text-foreground max-[600px]:text-sm">
        Estou disponível para construir experiências digitais modernas e escaláveis. Se você tem um
        projeto, uma oportunidade ou um desafio técnico, entre em contato.
      </p>
      <div className="grid grid-cols-3 gap-5 max-[600px]:grid-cols-1">
        {links.map(({ label, href, Icon }) => {
          let displayUrl = href;
          try {
            const parsedUrl = new URL(href);
            displayUrl = `${parsedUrl.hostname.replace(/^www\./, "")}${parsedUrl.pathname.replace(/\/$/, "")}`;
          } catch {
            // Keep the Supabase value visible when it is not a complete URL.
          }

          return (
            <Link
              className="flex min-h-22 min-w-0 items-center gap-4 rounded-2xl border border-border bg-card p-5 text-card-foreground transition duration-200 hover:border-accent hover:bg-muted motion-safe:hover:-translate-y-0.5 max-[600px]:min-h-20"
              href={href}
              key={label}
              target="_blank"
              rel="noreferrer"
            >
              <span className="grid size-6 shrink-0 place-items-center text-[22px] text-accent">
                <Icon aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-xs tracking-[.45px] text-muted-foreground uppercase">{label}</span>
                <span className="text-[13px] font-medium wrap-anywhere">{displayUrl}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
