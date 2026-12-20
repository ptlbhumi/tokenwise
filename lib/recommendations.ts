
import { compareModels } from "./comparison";
import type { WorkloadInput } from "./pricing";

export type RecommendationInput = WorkloadInput & {
  task: string;
  quality: string;
};

export function getSmartRecommendations(workload: RecommendationInput) {
  const comparison = compareModels(workload);
  const candidates = comparison.cheaperAlternatives;

  return {
    currentModel: comparison.currentModel,
    currentMonthlyCost: comparison.currentMonthlyCost,
    task: workload.task,
    qualityRequirement: workload.quality,
    candidates: candidates.map((item) => ({
      ...item,
      reason: `Estimated lower cost for your ${workload.task.toLowerCase()} workload.`,
      validation: `Benchmark response quality for your ${workload.task.toLowerCase()} task against your ${workload.quality} quality requirement before switching.`
    })),
    message: candidates.length
      ? "These models are lower-cost candidates. Test their output quality before making a switch."
      : "No lower-cost alternatives were found using the current demo pricing."
  };
}
