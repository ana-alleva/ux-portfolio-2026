import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CaseStudyTopNavigation } from "@/components/caseStudy/CaseStudyTopNavigation";
import { ExternalLink } from "lucide-react";
import { ZoomableImage } from "@/components/ui/ZoomableImage";

type HeroDetail = {
  label: string;
  value: string;
};

type HeroAction = {
  label: string;
  href: string;
  external?: boolean;
};

type HeroHighlight = {
  value: string;
  label: string;
};

type AmaTravelHeroProps = {
  badge: string;
  title: string;
  description: string;
  image: string;
  details: HeroDetail[];
  actions?: HeroAction[];
  highlight?: HeroHighlight;
};

export function AmaTravelHero({
  badge,
  title,
  description,
  image,
  details,
  actions,
  highlight,
}: AmaTravelHeroProps) {
  return (
    <section
      id="top"
      className="mx-auto max-w-7xl px-8 pb-10 pt-24 md:pb-0 md:pt-32"
    >
      <div className="flex flex-col items-start">
        <CaseStudyTopNavigation currentSlug="travel-insurance-audit" />

        <Badge variant="outline" className="mt-6">
          {badge}
        </Badge>

        <h1 className="mt-6 max-w-5xl text-4xl leading-none text-white md:text-7xl lg:text-8xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary md:text-xl">
          {description}
        </p>

        {highlight && (
          <div className="mt-8 flex max-w-2xl flex-col items-start gap-3 rounded-2xl border border-pink-500/30 bg-pink-500/5 p-5 sm:flex-row sm:items-center sm:gap-6 md:p-6">
            <p className="shrink-0 font-serif text-5xl leading-none text-pink-500 md:text-6xl">
              {highlight.value}
            </p>

            <p className="text-sm leading-6 text-white md:text-base">
              {highlight.label}
            </p>
          </div>
        )}

        {actions?.length ? (
          <div className="mt-8 flex flex-wrap gap-4">
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
              >
                <Button variant="outline">
                  {action.label}

                  {action.external && <ExternalLink className="ml-2 h-4 w-4" />}
                </Button>
              </a>
            ))}
          </div>
        ) : null}

        <div className="mt-10 grid w-full gap-6 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((detail) => (
            <div key={detail.label}>
              <p className="text-xs uppercase tracking-[0.2em] text-pink-500">
                {detail.label}
              </p>

              <p className="mt-2 text-sm text-white md:text-base">
                {detail.value}
              </p>
            </div>
          ))}
        </div>

        <ZoomableImage
          src={image}
          alt={title}
          className="mt-10 h-auto w-full rounded-xl object-contain md:mt-16 md:rounded-3xl"
        />
      </div>
    </section>
  );
}
