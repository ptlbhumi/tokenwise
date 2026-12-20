
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Play, Sparkles, Clock, AlertCircle, CheckCircle2, XCircle } from "lucide-react";

const models = [
  { name: "GPT-5.2", id: "gpt-5.2" },
  { name: "GPT-5 mini", id: "gpt-5-mini" },
  { name: "GPT-5 nano", id: "gpt-5-nano" }
];

type Result = {
  model: string;
  response: string;
  duration: number;
  error?: string;
};

type EvaluationStatus = "pass" | "fail";

type SavedWorkload = {
  task?: string;
  model?: string;
};

export default function PlaygroundPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedModels, setSelectedModels] = useState<string[]>([
    "gpt-5.2",
    "gpt-5-mini"
  ]);
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tasks, setTasks] = useState<string[]>(["Chat"]);
  const [selectedTask, setSelectedTask] = useState("Chat");
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationStatus>>({});

  useEffect(() => {
    try {
      const savedWorkloads = localStorage.getItem("tokenwise-workloads");

      if (savedWorkloads) {
        const workloads: SavedWorkload[] = JSON.parse(savedWorkloads);
        const availableTasks = Array.from(
          new Set(
            workloads
              .map((workload) => workload.task)
              .filter((task): task is string => Boolean(task))
          )
        );

        if (availableTasks.length > 0) {
          setTasks(availableTasks);
          setSelectedTask(availableTasks[0]);
        }
      }

      const savedEvaluations = localStorage.getItem("tokenwise-evaluations");

      if (savedEvaluations) {
        setEvaluations(JSON.parse(savedEvaluations));
      }
    } catch {
      setError("Could not load saved workloads or evaluations.");
    }
  }, []);

  function toggleModel(model: string) {
    setSelectedModels((previous) =>
      previous.includes(model)
        ? previous.filter((item) => item !== model)
        : [...previous, model]
    );
  }

  async function testModels() {
    if (!prompt.trim()) {
      setError("Please enter a prompt first.");
      return;
    }

    if (!selectedModels.length) {
      setError("Select at least one model.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    const responses = await Promise.all(
      selectedModels.map(async (model) => {
        const start = performance.now();

        try {
          const response = await fetch("/api/test-model", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              prompt,
              model
            })
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error || "Request failed.");
          }

          return {
            model,
            response: data.response,
            duration: performance.now() - start
          };
        } catch (err) {
          return {
            model,
            response: "",
            duration: performance.now() - start,
            error: err instanceof Error ? err.message : "Request failed."
          };
        }
      })
    );

    setResults(responses);
    setLoading(false);
  }

  function updateEvaluation(modelId: string, status: EvaluationStatus) {
    const modelName = models.find((item) => item.id === modelId)?.name;

    if (!modelName) return;

    const key = `${selectedTask}::${modelName}`;

    setEvaluations((previous) => {
      const updated = {
        ...previous,
        [key]: status
      };

      localStorage.setItem("tokenwise-evaluations", JSON.stringify(updated));

      return updated;
    });
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/compare"
          className="mb-8 inline-flex items-center gap-2 text-slate-400 hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to comparison
        </Link>

        <p className="mt-5 text-xs font-bold tracking-widest text-emerald-400">
          TOKENWISE AI PLAYGROUND
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Compare AI Responses
        </h1>

        <p className="mt-3 max-w-2xl text-sm text-slate-400">
          Enter one prompt, select multiple models and compare simulated responses side by side.
        </p>

        <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
          Demo mode: Responses and processing times are simulated. They are not actual AI model outputs or benchmark results.
        </div>

        <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <label className="font-semibold" htmlFor="task">
            Workload task
          </label>

          <select
            id="task"
            value={selectedTask}
            onChange={(event) => setSelectedTask(event.target.value)}
            className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white outline-none focus:border-emerald-500"
          >
            {tasks.map((task) => (
              <option key={task} value={task}>
                {task}
              </option>
            ))}
          </select>

          <label className="mt-6 block font-semibold" htmlFor="prompt">
            Your test prompt
          </label>

          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Example: Explain how REST APIs work with a simple real-world example."
            rows={6}
            maxLength={10000}
            className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-white outline-none focus:border-emerald-500"
          />

          <p className="mt-2 text-right text-xs text-slate-500">
            {prompt.length}/10000 characters
          </p>

          <h2 className="mt-6 font-semibold">Select models</h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {models.map((model) => (
              <label
                key={model.id}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 ${
                  selectedModels.includes(model.id)
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "border-slate-700 bg-slate-950"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedModels.includes(model.id)}
                  onChange={() => toggleModel(model.id)}
                  className="accent-emerald-500"
                />
                <span className="text-sm font-medium">{model.name}</span>
              </label>
            ))}
          </div>

          {error && (
            <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} />
              {error}
            </p>
          )}

          <button
            onClick={testModels}
            disabled={loading}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play size={17} />
            {loading ? "Testing models..." : "Compare Responses"}
          </button>
        </section>

        {loading && (
          <p className="mt-6 text-sm text-emerald-400">
            Generating simulated responses...
          </p>
        )}

        {results.length > 0 && (
          <section className="mt-8">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="text-emerald-400" />
              <h2 className="text-xl font-bold">Model Responses</h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {results.map((result) => {
                const modelName =
                  models.find((item) => item.id === result.model)?.name ||
                  result.model;

                const evaluation = evaluations[`${selectedTask}::${modelName}`];

                return (
                  <div
                    key={result.model}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                  >
                    <h3 className="font-bold text-emerald-400">
                      {modelName}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={14} />
                      Demo processing time: {(result.duration / 1000).toFixed(2)} seconds
                    </p>

                    {result.error ? (
                      <p className="mt-5 text-sm text-red-400">
                        {result.error}
                      </p>
                    ) : (
                      <>
                        <div className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                          {result.response || "No response was returned."}
                        </div>

                        <div className="mt-6 border-t border-slate-800 pt-5">
                          <p className="mb-3 text-sm font-semibold">
                            Evaluate this response
                          </p>

                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => updateEvaluation(result.model, "pass")}
                              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold ${
                                evaluation === "pass"
                                  ? "border-emerald-500 bg-emerald-500 text-slate-950"
                                  : "border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10"
                              }`}
                            >
                              <CheckCircle2 size={16} />
                              Pass
                            </button>

                            <button
                              onClick={() => updateEvaluation(result.model, "fail")}
                              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold ${
                                evaluation === "fail"
                                  ? "border-red-500 bg-red-500 text-white"
                                  : "border-red-500/50 text-red-400 hover:bg-red-500/10"
                              }`}
                            >
                              <XCircle size={16} />
                              Fail
                            </button>
                          </div>

                          {evaluation && (
                            <p className="mt-3 text-xs text-slate-400">
                              Saved evaluation: {evaluation.toUpperCase()} for {selectedTask}.
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
