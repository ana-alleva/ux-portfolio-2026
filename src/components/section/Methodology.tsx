import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/Reveal";
import { cards } from "@/data/cards";

export function Methodology() {
  return (
    <section id="methodology" className="px-6 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge variant="outline">{cards.badge}</Badge>

            <h2 className="mt-6 text-4xl leading-none tracking-tight text-white md:text-6xl">
              {cards.title}
            </h2>
          </div>

          <p className="max-w-md text-primary">{cards.description}</p>
        </div>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-pink-500/0 via-pink-500/60 to-violet-500/0 lg:block" />

          <div className="grid gap-6 lg:grid-cols-3">
            {cards.projects.map((step, index) => (
              <Reveal key={step.id} delay={index * 150}>
                <div className="group relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-pink-500/50 bg-background font-serif text-lg text-pink-500 transition-colors duration-300 group-hover:bg-pink-500 group-hover:text-white">
                    {step.id}
                  </div>

                  <div className="mt-6 rounded-3xl border border-white/10 bg-card p-6 transition-colors duration-300 group-hover:border-pink-500/40 md:p-8">
                    <h3 className="text-3xl tracking-tight text-white">
                      {step.title}
                    </h3>

                    <p className="mt-4 leading-relaxed text-primary">
                      {step.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                      {step.listItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-white"
                        >
                          <Check className="h-4 w-4 shrink-0 text-pink-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
