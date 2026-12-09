import { ArrowRight } from "lucide-react";
import { heroData } from "@/data/hero";
import { contactData } from "@/data/contact";
import { navData } from "@/data/navBar";
import { featuredProjectsData } from "@/data/featureProjects";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/button";
import { HeroShowcase } from "@/components/ui/HeroShowcase";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import avatar from "@/assets/alleva-ana.png";

export function Hero() {
  const titleStart = heroData.title.replace(heroData.titleHighlight, "");

  const showcaseImages = featuredProjectsData.projects.map((project) => ({
    src: project.image,
    alt: project.title,
  }));

  return (
    <section
      id="hero"
      className="relative px-6 pb-4 pt-28 md:px-12 md:pb-10 md:pt-36"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 xl:grid-cols-[0.95fr_1.05fr] xl:gap-12">
        {/* LEFT */}
        <div className="w-full min-w-0">
          <div
            id="hero-identity"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 backdrop-blur"
          >
            <img
              src={avatar}
              alt={navData.title}
              draggable={false}
              className="h-9 w-9 rounded-full"
            />

            <span className="text-sm font-medium text-white">
              {navData.title}
            </span>

            <span className="flex items-center gap-2 text-xs text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {contactData.badge}
            </span>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-pink-500 md:text-sm">
            {heroData.badge}
          </p>

          <h1 className="mt-5 w-full text-5xl leading-[0.92] tracking-tight text-white md:text-7xl xl:text-8xl">
            {titleStart}
            <span className="bg-gradient-to-r from-pink-500 via-fuchsia-400 to-violet-400 bg-clip-text pr-[0.12em] italic text-transparent">
              {heroData.titleHighlight}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-primary md:text-xl">
            {heroData.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#featuredProjects">
              <Button
                size="lg"
                className="group h-12 w-full gap-2 rounded-full px-7 text-base sm:w-auto"
              >
                {heroData.buttonPrimary}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>

            <a href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="h-12 w-full rounded-full border-white/30 px-7 text-base hover:border-pink-500 hover:bg-pink-500 hover:text-white sm:w-auto"
              >
                {heroData.buttonSecondary}
              </Button>
            </a>
          </div>

          {/* STATS */}
          <div className="mt-12 grid w-full max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6 md:gap-8">
            {heroData.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl text-white md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-zinc-500 md:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <Reveal delay={200}>
          <HeroShowcase images={showcaseImages} />
        </Reveal>
      </div>

      <div className="mb-4 mt-10 hidden justify-center md:flex">
        <ScrollIndicator />
      </div>

      {/* WORKED WITH */}
      <div className="mx-auto mt-6 max-w-7xl border-y border-white/10 py-8 md:mt-6 md:py-10">
        <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-primary">
          {heroData.companiesTitle}
        </p>

        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-16 pr-16">
            {[...heroData.companies, ...heroData.companies].map(
              (company, index) => (
                <span
                  key={`${company}-${index}`}
                  aria-hidden={index >= heroData.companies.length}
                  className="whitespace-nowrap font-serif text-2xl font-medium text-white/60 md:text-3xl"
                >
                  {company}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
