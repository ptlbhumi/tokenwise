
export type ModelPricing = {
  inputPerMillion: number;
  outputPerMillion: number;
};

export const MODEL_PRICING: Record<string, ModelPricing> = {
  "GPT-5.2": { inputPerMillion: 2, outputPerMillion: 14 },
  "GPT-5 mini": { inputPerMillion: 0.25, outputPerMillion: 2 },
  "GPT-5 nano": { inputPerMillion: 0.05, outputPerMillion: 0.4 },

  "Claude Opus 4.5": { inputPerMillion: 5, outputPerMillion: 25 },
  "Claude Sonnet 4.5": { inputPerMillion: 3, outputPerMillion: 15 },
  "Claude Haiku 4.5": { inputPerMillion: 1, outputPerMillion: 5 },

  "Gemini 3 Pro": { inputPerMillion: 2, outputPerMillion: 12 },
  "Gemini 2.5 Flash": { inputPerMillion: 0.3, outputPerMillion: 2.5 },
  "Gemini 2.5 Flash-Lite": { inputPerMillion: 0.1, outputPerMillion: 0.4 },

  "Mistral Large": { inputPerMillion: 2, outputPerMillion: 6 },
  "Mistral Small": { inputPerMillion: 0.2, outputPerMillion: 0.6 },
  "Ministral 3B": { inputPerMillion: 0.04, outputPerMillion: 0.04 },

  "DeepSeek V3.2": { inputPerMillion: 0.28, outputPerMillion: 0.42 },
  "DeepSeek Chat": { inputPerMillion: 0.28, outputPerMillion: 0.42 },
  "DeepSeek Reasoner": { inputPerMillion: 0.28, outputPerMillion: 0.42 },

  "Llama 4 Maverick": { inputPerMillion: 0.2, outputPerMillion: 0.6 },
  "Llama 3.3 70B": { inputPerMillion: 0.59, outputPerMillion: 0.79 },
  "Llama 3.1 8B": { inputPerMillion: 0.05, outputPerMillion: 0.08 },
};

export type WorkloadInput = {
  model: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  repeatedInputPercent: number;
  batchableRequestsPercent: number;
};

export function calculateWorkloadCost(workload: WorkloadInput) {
  const pricing = MODEL_PRICING[workload.model];

  if (!pricing) {
    throw new Error(`Pricing not available for ${workload.model}`);
  }

  const {
    requestsPerMonth,
    inputTokens,
    outputTokens,
    repeatedInputPercent,
    batchableRequestsPercent,
  } = workload;

  const values = [
    requestsPerMonth,
    inputTokens,
    outputTokens,
    repeatedInputPercent,
    batchableRequestsPercent,
  ];

  if (
    values.some((value) => !Number.isFinite(value) || value < 0) ||
    requestsPerMonth <= 0 ||
    repeatedInputPercent > 100 ||
    batchableRequestsPercent > 100
  ) {
    throw new Error("Invalid workload values.");
  }

  const totalInputTokens = requestsPerMonth * inputTokens;
  const totalOutputTokens = requestsPerMonth * outputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) * pricing.inputPerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) * pricing.outputPerMillion;

  const currentCost = inputCost + outputCost;

  const cacheSavings =
    inputCost * (repeatedInputPercent / 100) * 0.9;

  const costAfterCaching = currentCost - cacheSavings;

  const batchSavings =
    costAfterCaching * (batchableRequestsPercent / 100) * 0.5;

  const optimizedCost = costAfterCaching - batchSavings;
  const potentialSavings = currentCost - optimizedCost;

  return {
    totalInputTokens,
    totalOutputTokens,
    currentCost: Number(currentCost.toFixed(2)),
    optimizedCost: Number(optimizedCost.toFixed(2)),
    potentialSavings: Number(potentialSavings.toFixed(2)),
    savingsPercentage:
      currentCost > 0
        ? Number(((potentialSavings / currentCost) * 100).toFixed(2))
        : 0,
    cacheSavings: Number(cacheSavings.toFixed(2)),
    batchSavings: Number(batchSavings.toFixed(2)),
  };
}
