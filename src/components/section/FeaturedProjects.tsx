import { ArrowUpRight } from "lucide-react";
import { featuredProjectsData } from "@/data/featureProjects";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type Project = (typeof featuredProjectsData.projects)[number];

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-4">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-zinc-500">
          Problem
        </p>
        <p className="mt-1.5 text-sm text-white">{project.problem}</p>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-widest text-zinc-500">
          Role
        </p>
        <p className="mt-1.5 text-sm text-white">{project.role}</p>
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-widest text-zinc-500">
          Outcome
        </p>
        <p className="mt-1.5 text-sm text-white">{project.outcome}</p>
      </div>
    </div>
  );
}

function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-primary"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function ReadLink() {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-pink-500">
      {featuredProjectsData.link}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  );
}

function ProjectImage({
  project,
  fill = false,
}: {
  project: Project;
  fill?: boolean;
}) {
  return (
    <img
      src={project.image}
      alt={project.title}
      draggable={false}
      onContextMenu={(event) => event.preventDefault()}
      className={`w-full select-none transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
        fill
          ? "h-full object-cover object-left-top"
          : "h-auto rounded-2xl border border-white/10 object-contain shadow-2xl shadow-black/50"
      }`}
    />
  );
}

export function FeaturedProjects() {
  const [lead, ...rest] = featuredProjectsData.projects;

  return (
    <section
      id="featuredProjects"
      className="scroll-mt-28 px-6 pb-14 pt-10 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge variant="outline">{featuredProjectsData.badge}</Badge>

              <h2 className="mt-6 text-4xl leading-none tracking-tight text-white md:text-6xl">
                {featuredProjectsData.title}
              </h2>
            </div>

            <p className="max-w-md text-primary">
              {featuredProjectsData.description}
            </p>
          </div>
        </Reveal>

        {/* Lead project */}
        <Reveal className="mt-14">
          <SpotlightCard
            to={`/projects/${lead.slug}`}
            label={`View ${lead.title} case study`}
          >
            <div className="grid items-center gap-10 p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
              <div className="flex flex-col gap-6">
                <p className="font-serif text-sm text-pink-500">
                  {lead.id} — Featured
                </p>

                <h3 className="text-4xl leading-none tracking-tight text-white md:text-6xl">
                  {lead.title}
                </h3>

                <p className="text-base leading-relaxed text-primary md:text-lg">
                  {lead.description}
                </p>

                <ProjectTags tags={lead.tags} />

                <ProjectMeta project={lead} />

                <ReadLink />
              </div>

              <div className="relative order-first lg:order-none">
                <div className="pointer-events-none absolute inset-6 rounded-full bg-pink-500/30 blur-[80px]" />
                <div className="relative">
                  <ProjectImage project={lead} />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Other projects */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 120} className="h-full">
              <SpotlightCard
                to={`/projects/${project.slug}`}
                label={`View ${project.title} case study`}
                className="h-full"
              >
                <div className="flex h-full flex-col gap-6 p-6 md:p-8">
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-background">
                    <ProjectImage project={project} fill />
                  </div>

                  <p className="font-serif text-sm text-pink-500">
                    {project.id}
                  </p>

                  <h3 className="-mt-3 text-3xl leading-tight tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-primary">
                    {project.description}
                  </p>

                  <ProjectTags tags={project.tags} />

                  <div className="mt-auto flex flex-col gap-6">
                    <ProjectMeta project={project} />
                    <ReadLink />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
