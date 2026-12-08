import { Badge } from "@/components/ui/badge";
import { ExperienceItem } from "@/components/ui/experienceItem";
import { experienceData } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-28 px-6 py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Badge variant="outline">{experienceData.badge}</Badge>

        <div className="mt-6">
          <h2 className="mt-6 max-w-4xl text-4xl leading-none tracking-tight text-white md:text-6xl">
            {experienceData.title}
          </h2>

          <p className="mt-6 max-w-2xl text-primary">
            {experienceData.description}
          </p>
        </div>

        <div className="mt-14">
          {experienceData.jobs.map((job) => (
            <ExperienceItem
              key={job.company}
              years={job.years}
              role={job.role}
              company={job.company}
              description={job.description}
              metrics={job.metrics}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
