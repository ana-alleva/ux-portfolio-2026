import { Badge } from "@/components/ui/badge";
import { skillsData } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 px-6 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Badge variant="outline">{skillsData.badge}</Badge>

        <h2 className="mt-6 text-4xl leading-none tracking-tight text-white md:text-6xl">
          {skillsData.title}
        </h2>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {skillsData.categories.map((category) => (
            <div
              key={category.id}
              className="group grid gap-5 py-8 md:grid-cols-[280px_1fr] md:items-center"
            >
              <h3 className="text-2xl tracking-tight text-white transition-colors duration-300 group-hover:text-pink-500 md:text-3xl">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition-colors duration-300 hover:border-pink-500/60 hover:bg-pink-500/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
