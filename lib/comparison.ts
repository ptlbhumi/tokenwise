
import { MODEL_PRICING, calculateWorkloadCost, type WorkloadInput } from "./pricing";

const MODEL_PROVIDERS: Record<string, string> = {
  "GPT-5.2": "OpenAI",
  "GPT-5 mini": "OpenAI",
  "GPT-5 nano": "OpenAI",
  "Claude Opus 4.5": "Anthropic",
  "Claude Sonnet 4.5": "Anthropic",
  "Claude Haiku 4.5": "Anthropic",
  "Gemini 3 Pro": "Google",
  "Gemini 2.5 Flash": "Google",
  "Gemini 2.5 Flash-Lite": "Google",
  "Mistral Large": "Mistral",
  "Mistral Small": "Mistral",
  "Ministral 3B": "Mistral",
  "DeepSeek V3.2": "DeepSeek",
  "DeepSeek Chat": "DeepSeek",
  "DeepSeek Reasoner": "DeepSeek",
  "Llama 4 Maverick": "Groq",
  "Llama 3.3 70B": "Groq",
  "Llama 3.1 8B": "Groq"
};

export type ModelComparisonItem = {
  model: string;
  provider: string;
  optimizedMonthlyCost: number;
  potentialSavings: number;
  savingsPercentage: number;
};

export function compareModels(workload: WorkloadInput) {
  const current = calculateWorkloadCost(workload);

  const comparisons: ModelComparisonItem[] = Object.keys(MODEL_PRICING)
    .filter((model) => model !== workload.model)
    .map((model) => {
      const result = calculateWorkloadCost({
        ...workload,
        model
      });

      const savings = current.optimizedCost - result.optimizedCost;

      return {
        model,
        provider: MODEL_PROVIDERS[model] ?? "Other",
        optimizedMonthlyCost: result.optimizedCost,
        potentialSavings: savings,
        savingsPercentage:
          current.optimizedCost > 0
            ? (savings / current.optimizedCost) * 100
            : 0
      };
    })
    .sort(
      (a, b) =>
        a.optimizedMonthlyCost - b.optimizedMonthlyCost
    );

  return {
    currentModel: workload.model,
    currentMonthlyCost: current.optimizedCost,
    comparisons,
    cheaperAlternatives: comparisons.filter(
      (item) => item.potentialSavings > 0
    ),
    cheapestAlternative: comparisons[0] ?? null
  };
}
