import { caseStudies } from "@/data/caseStudies";
import { AtalaHero } from "@/components/caseStudy/Atala/AtalaHero";
import { AtalaContext } from "@/components/caseStudy/Atala/AtalaContext";
import { CaseStudyNavigation } from "@/components/caseStudy/CaseStudyNavigation";
import { AtalaRole } from "@/components/caseStudy/Atala/AtalaRole";
import { AtalaLearnings } from "@/components/caseStudy/Atala/AtalaLearnings";
import { AtalaDesignDecisions } from "@/components/caseStudy/Atala/AtalaDesignDecisions";
import { AtalaSolution } from "@/components/caseStudy/Atala/AtalaSolution";
import { AtalaEvaluation } from "@/components/caseStudy/Atala/AtalaEvaluation";
import { AtalaOutcomes } from "@/components/caseStudy/Atala/AtalaOutcomes";
import { AtalaValidation } from "@/components/caseStudy/Atala/AtalaValidation";

export function AtalaCaseStudy() {
  const caseStudy = caseStudies.find(
    (project) => project.slug === "atala-prism",
  );

  if (
    !caseStudy ||
    !caseStudy.hero.details ||
    !caseStudy.context ||
    !caseStudy.role ||
    !caseStudy.learnings ||
    !caseStudy.designDecisions ||
    !caseStudy.solutionOverview ||
    !caseStudy.evaluation ||
    !caseStudy.outcomes ||
    !caseStudy.validation
  ) {
    return null;
  }

  return (
    <div className="pb-10 md:pb-20">
      <AtalaHero
        badge={caseStudy.hero.badge}
        title={caseStudy.hero.title}
        description={caseStudy.hero.description}
        image={caseStudy.hero.image}
        details={caseStudy.hero.details}
        note={caseStudy.hero.note}
        actions={caseStudy.hero.actions}
      />
      <AtalaContext
        badge={caseStudy.context.badge}
        title={caseStudy.context.title}
        description={caseStudy.context.description}
        opportunity={caseStudy.context.opportunity}
        image={caseStudy.context.image}
      />
      <AtalaRole
        title={caseStudy.role.title}
        items={caseStudy.role.items}
      />
      <AtalaLearnings
        title={caseStudy.learnings.title}
        tags={caseStudy.learnings.tags}
        cards={caseStudy.learnings.cards}
      />
      <AtalaDesignDecisions decisions={caseStudy.designDecisions} />
      <AtalaSolution
        title={caseStudy.solutionOverview.title}
        description={caseStudy.solutionOverview.description}
        items={caseStudy.solutionOverview.items}
      />
      <AtalaEvaluation
        title={caseStudy.evaluation.title}
        description={caseStudy.evaluation.description}
        criteria={caseStudy.evaluation.criteria}
      />
      <AtalaOutcomes
        title={caseStudy.outcomes.title}
        metrics={caseStudy.outcomes.metrics}
        description={caseStudy.outcomes.description}
      />
      <AtalaValidation
        title={caseStudy.validation.title}
        paragraphs={caseStudy.validation.paragraphs}
      />
      <CaseStudyNavigation />
    </div>
  );
}
