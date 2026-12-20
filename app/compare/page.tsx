
"use client";

import { getSmartRecommendations } from "@/lib/recommendations";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TrendingDown,
  Trophy,
  ShieldCheck,
  ClipboardCheck,
  Sparkles
} from "lucide-react";
import {
  MODEL_PRICING,
  calculateWorkloadCost,
  type WorkloadInput
} from "@/lib/pricing";

type SavedWorkload = {
  id: number;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  cacheShare: number;
  batchShare: number;
};

type EvaluationStatus = "not-tested" | "pass" | "fail";

type Recommendation = {
  model: string;
  provider: string;
  potentialSavings: number;
  reason: string;
  validation: string;
  workloadTask: string;
  currentModel: string;
  qualityRequirement: string;
  evaluationStatus: EvaluationStatus;
  workloadCount: number;
  currentModels: string[];
};

const providers: Record<string, string> = {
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

export default function ComparePage() {
  const [workloads, setWorkloads] = useState<SavedWorkload[]>([]);
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationStatus>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved =
        sessionStorage.getItem("tokenwise-workloads") ||
        localStorage.getItem("tokenwise-workloads");

      if (saved) {
        setWorkloads(JSON.parse(saved));
      }

      const savedEvaluations = localStorage.getItem("tokenwise-evaluations");

      if (savedEvaluations) {
        setEvaluations(JSON.parse(savedEvaluations));
      }
    } catch {
      setWorkloads([]);
      setEvaluations({});
    }

    setLoaded(true);
  }, []);

  const models = Object.keys(MODEL_PRICING);

  const currentCost = workloads.reduce((total, item) => {
    const workload: WorkloadInput = {
      model: item.model,
      requestsPerMonth: item.requests,
      inputTokens: item.inputTokens,
      outputTokens: item.outputTokens,
      repeatedInputPercent: item.cacheShare,
      batchableRequestsPercent: item.batchShare
    };

    return total + calculateWorkloadCost(workload).optimizedCost;
  }, 0);

  const comparisons = models.map((model) => {
    const totalCost = workloads.reduce((total, item) => {
      const workload: WorkloadInput = {
        model,
        requestsPerMonth: item.requests,
        inputTokens: item.inputTokens,
        outputTokens: item.outputTokens,
        repeatedInputPercent: item.cacheShare,
        batchableRequestsPercent: item.batchShare
      };

      return total + calculateWorkloadCost(workload).optimizedCost;
    }, 0);

    return {
      model,
      provider: providers[model] ?? "Other",
      cost: totalCost,
      savings: currentCost - totalCost
    };
  }).sort((a, b) => a.cost - b.cost);

  const cheapest = comparisons[0];

  const recommendationMap = new Map<string, Recommendation>();

  workloads.forEach((item) => {
    const recommendation = getSmartRecommendations({
      model: item.model,
      requestsPerMonth: item.requests,
      inputTokens: item.inputTokens,
      outputTokens: item.outputTokens,
      repeatedInputPercent: item.cacheShare,
      batchableRequestsPercent: item.batchShare,
      task: item.task,
      quality: item.quality
    });

    recommendation.candidates.forEach((candidate) => {
      const key = `${item.task}::${candidate.model}`;
      const status = evaluations[key] ?? "not-tested";
      const existing = recommendationMap.get(key);

      if (existing) {
        existing.potentialSavings += candidate.potentialSavings;
        existing.workloadCount += 1;

        if (!existing.currentModels.includes(item.model)) {
          existing.currentModels.push(item.model);
        }

        if (status === "fail") {
          existing.evaluationStatus = "fail";
        } else if (
          status === "pass" &&
          existing.evaluationStatus !== "fail"
        ) {
          existing.evaluationStatus = "pass";
        }
      } else {
        recommendationMap.set(key, {
          ...candidate,
          workloadTask: item.task,
          currentModel: item.model,
          qualityRequirement: item.quality,
          evaluationStatus: status,
          workloadCount: 1,
          currentModels: [item.model]
        });
      }
    });
  });

  const recommendations = Array.from(recommendationMap.values());

  const passedRecommendations = recommendations
    .filter((item) => item.evaluationStatus === "pass")
    .sort((a, b) => b.potentialSavings - a.potentialSavings);

  const untestedRecommendations = recommendations
    .filter((item) => item.evaluationStatus === "not-tested")
    .sort((a, b) => b.potentialSavings - a.potentialSavings);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-white">
        Loading comparison...
      </main>
    );
  }

  if (!workloads.length) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-white">
        <h1 className="text-2xl font-bold">No workload found</h1>
        <p className="mt-3 text-slate-400">
          Please add a workload before comparing models.
        </p>
        <Link href="/analyze" className="mt-6 inline-block text-emerald-400">
          Add workload
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/results"
          className="mb-8 inline-flex items-center gap-2 text-slate-400 hover:text-white"
        >
          <ArrowLeft size={17} /> Back to results
        </Link>

        <p className="text-xs font-bold tracking-widest text-emerald-400">
          TOKENWISE MODEL INTELLIGENCE
        </p>

        <h1 className="mt-3 text-3xl font-bold">Model Comparison</h1>

        <p className="mt-2 text-slate-400">
          Compare estimated monthly costs across all available models using your saved workloads.
        </p>

        <p className="mt-3 text-xs text-amber-400">
          Illustrative demo pricing and optimization assumptions. Not live provider quotes.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Current estimated cost</p>
            <h2 className="mt-3 text-2xl font-bold">${currentCost.toFixed(2)}</h2>
          </div>

          <div className="rounded-xl border border-emerald-500/40 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Lowest estimated cost</p>
            <h2 className="mt-3 text-2xl font-bold text-emerald-400">
              ${cheapest.cost.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Potential difference</p>
            <h2 className="mt-3 text-2xl font-bold text-emerald-400">
              ${(currentCost - cheapest.cost).toFixed(2)}
            </h2>
          </div>
        </div>

        <section className="mt-8 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="mb-5 flex items-center gap-2">
            <TrendingDown className="text-emerald-400" />
            <h2 className="text-lg font-bold">Estimated model costs</h2>
          </div>

          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr>
                <th className="py-3">Model</th>
                <th className="py-3">Provider</th>
                <th className="py-3">Monthly cost</th>
                <th className="py-3">Difference vs current</th>
              </tr>
            </thead>

            <tbody>
              {comparisons.map((item, index) => (
                <tr key={item.model} className="border-b border-slate-800">
                  <td className="py-4 font-medium">
                    <div className="flex items-center gap-2">
                      {index === 0 && (
                        <Trophy size={15} className="text-amber-400" />
                      )}
                      {item.model}
                    </div>
                  </td>

                  <td className="py-4 text-slate-400">{item.provider}</td>

                  <td className="py-4 font-semibold">
                    ${item.cost.toFixed(2)}
                  </td>

                  <td
                    className={`py-4 font-semibold ${
                      item.savings > 0
                        ? "text-emerald-400"
                        : item.savings < 0
                          ? "text-red-400"
                          : "text-slate-400"
                    }`}
                  >
                    {item.savings > 0
                      ? `Save $${item.savings.toFixed(2)}`
                      : item.savings < 0
                        ? `+$${Math.abs(item.savings).toFixed(2)}`
                        : "Current cost"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="mt-6 rounded-xl border border-emerald-500/30 bg-slate-900 p-5">
          <h2 className="font-bold text-emerald-400">Lowest estimated cost</h2>
          <p className="mt-2 text-xl font-bold">{cheapest.model}</p>
          <p className="mt-1 text-sm text-slate-400">
            {cheapest.provider} · ${cheapest.cost.toFixed(2)} per month
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Lowest cost does not automatically mean best quality or suitability. Validate model performance before switching.
          </p>
        </div>

        <section className="mt-8 rounded-xl border border-emerald-500/30 bg-slate-900 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Smart Model Recommendations
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Recommendations use your recorded quality evaluation results and combine savings across matching workloads.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/evaluate"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <ClipboardCheck size={18} />
              Test Model Quality
            </Link>

            <Link
              href="/playground"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500 px-5 py-3 font-semibold text-emerald-400 hover:bg-emerald-500/10"
            >
              <Sparkles size={18} />
              Open AI Playground
            </Link>
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="text-emerald-400" />
              <h3 className="text-lg font-semibold text-emerald-400">
                Passed your quality test
              </h3>
            </div>

            {passedRecommendations.length === 0 ? (
              <p className="text-sm text-slate-400">
                No cheaper alternatives have passed your quality tests yet.
              </p>
            ) : (
              <div className="space-y-4">
                {passedRecommendations.map((item) => (
                  <div
                    key={`${item.workloadTask}-${item.model}`}
                    className="rounded-lg border border-emerald-500/30 p-4"
                  >
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <h4 className="font-semibold">{item.model}</h4>
                        <p className="text-sm text-slate-400">
                          {item.provider} · {item.workloadTask}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Across {item.workloadCount} workload(s)
                        </p>
                      </div>

                      <p className="font-bold text-emerald-400">
                        Save ${item.potentialSavings.toFixed(2)}
                      </p>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">
                      {item.reason}
                    </p>

                    <p className="mt-2 text-xs text-emerald-400">
                      Passed your recorded evaluation for this task.
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold text-amber-300">
              Needs testing
            </h3>

            {untestedRecommendations.length === 0 ? (
              <p className="text-sm text-slate-400">
                No untested cheaper alternatives remain.
              </p>
            ) : (
              <div className="space-y-4">
                {untestedRecommendations.map((item) => (
                  <div
                    key={`${item.workloadTask}-${item.model}`}
                    className="rounded-lg border border-slate-700 p-4"
                  >
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <h4 className="font-semibold">{item.model}</h4>
                        <p className="text-sm text-slate-400">
                          {item.provider} · {item.workloadTask}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Across {item.workloadCount} workload(s)
                        </p>
                      </div>

                      <p className="font-bold text-emerald-400">
                        Save ${item.potentialSavings.toFixed(2)}
                      </p>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">
                      {item.reason}
                    </p>

                    <p className="mt-2 text-xs text-amber-300">
                      {item.validation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Models marked Pass or Fail reflect your own recorded evaluations, not independently verified benchmark results. Failed models are excluded from these recommendations.
          </p>
        </section>
      </div>
    </main>
  );
}
