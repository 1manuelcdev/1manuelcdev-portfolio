import { HeroContent } from "@/components/fragments/HeroContent";
import type { HeroContent as HeroContentType } from "@/lib/supabase/services/hero";

type Props = { content: HeroContentType; showProjects: boolean };

export function Hero({ content, showProjects }: Props) {
  return (
    <section
      className={`mb-12 grid min-h-[clamp(32rem,72svh,43rem)] scroll-mt-4 items-center gap-[clamp(1.5rem,4vw,3rem)]
        rounded-[clamp(1.25rem,3vw,2rem)] border border-border bg-card
        bg-[radial-gradient(ellipse_at_100%_0%,color-mix(in_oklab,var(--accent)_19%,transparent),transparent_58%),radial-gradient(ellipse_at_0%_100%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_57%)]
        px-[clamp(1rem,5vw,4rem)] py-[clamp(2rem,6vw,5rem)] max-[600px]:mb-8 max-[600px]:min-h-0
        min-[601px]:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]`}
      id="top"
      tabIndex={-1}
    >
      <HeroContent content={content} showProjects={showProjects} />
      <div
        className={`aspect-6/5 w-full rounded-xl border border-border bg-background
          bg-[url('https://eefsvvxawvjdzjdhcbuf.supabase.co/storage/v1/object/public/1manuelcdev-portfolio-media/hero-v3.png')] bg-cover bg-center`}
        role="img"
        aria-label="Retrato de Manuel Carlos"
      />
    </section>
  );
}
