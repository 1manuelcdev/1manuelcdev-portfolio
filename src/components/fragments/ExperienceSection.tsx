import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Experience } from "@/lib/supabase/services/experience";

type Props = { experiences: Experience[] };

function formatExperienceDate(dateString: string) {
  const date = parse(dateString, "yyyy-MM-dd", new Date());
  return format(date, "MMM yyyy", { locale: ptBR }).replace(".", "");
}

export function ExperienceSection({ experiences }: Props) {
  return (
    <section
      id="experience-section"
      className="flex scroll-mt-4 flex-col gap-8 py-12 max-[600px]:gap-6 max-[600px]:py-9"
      aria-labelledby="experience-heading"
      tabIndex={-1}
    >
      <h2
        id="experience-heading"
        className="text-[22px] font-[550] tracking-[-.5px] text-foreground max-[600px]:text-[19px]"
      >
        Experiência Profissional
      </h2>
      {experiences.length > 0 && (
        <ol
          className={`relative m-0 list-none ps-(--timeline-inset) [--timeline-inset:clamp(1.25rem,3vw,2.5rem)]
            min-[601px]:ps-0 min-[601px]:[--timeline-column:clamp(9rem,21%,16rem)]
            before:absolute before:start-0 before:top-4 before:bottom-0 before:w-px
            min-[601px]:before:start-(--timeline-column)
            before:bg-[linear-gradient(var(--border)_calc(100%_-_2rem),transparent)]`}
          role="list"
        >
          {experiences.map((exp) => (
            <li
              className={`wrap-anywhere min-[601px]:grid min-[601px]:min-h-56
                min-[601px]:grid-cols-[var(--timeline-column)_minmax(0,1fr)]
                min-[601px]:items-start min-[601px]:gap-(--timeline-inset)
                [--experience-spacing:clamp(3rem,7vw,6rem)] last:[--experience-spacing:1.5rem]
                max-[600px]:pb-(--experience-spacing)`}
              key={exp.id}
            >
              <header
                className={`relative z-10 bg-background pt-1 pb-3
                  min-[601px]:sticky min-[601px]:top-24 min-[601px]:pe-(--timeline-inset) min-[601px]:text-end
                  before:absolute before:start-[calc(-1*var(--timeline-inset)_-_4px)] before:top-[.8rem]
                  min-[601px]:before:start-auto min-[601px]:before:end-[-4px]
                  before:size-[9px] before:rounded-full before:bg-accent before:ring-4 before:ring-background
                  [@media(max-height:320px)]:relative [@media(max-height:320px)]:top-auto`}
              >
                <h3 className="m-0 text-[17px] leading-tight font-semibold text-foreground">
                  {exp.company}
                </h3>
                <p className="m-0 mt-2 text-[13px] text-muted-foreground">
                  <time dateTime={exp.from_date}>{formatExperienceDate(exp.from_date)}</time>
                  {exp.is_current
                    ? " – Presente"
                    : exp.to_date && (
                        <>
                          {" "}
                          – <time dateTime={exp.to_date}>{formatExperienceDate(exp.to_date)}</time>
                        </>
                      )}
                </p>
                {exp.location && (
                  <p className="m-0 mt-1 text-[.8125rem] text-muted-foreground">{exp.location}</p>
                )}
              </header>
              <div className="flex flex-col gap-7 pb-(--experience-spacing) max-[600px]:pb-0">
                {!!exp.images?.length && (
                  <div
                    className="flex items-start gap-4 overflow-x-auto"
                    role="group"
                    aria-label={`Fotos de ${exp.company}`}
                    tabIndex={0}
                  >
                    {exp.images.map((image) => (
                      <img
                        key={image.url}
                        src={image.url}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-[224px] w-auto max-w-none shrink-0 rounded-lg object-contain"
                      />
                    ))}
                  </div>
                )}
                <div className="max-w-[68ch] pt-2">
                  <p className="m-0 text-lg leading-tight font-semibold tracking-tight text-foreground max-[600px]:text-base">
                    {exp.title}
                  </p>
                  {exp.description && (
                    <p className="m-0 mt-4 text-[15px] leading-[1.75] whitespace-pre-line text-muted-foreground max-[600px]:text-sm">
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
