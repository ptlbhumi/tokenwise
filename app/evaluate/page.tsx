
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ClipboardCheck, ShieldCheck } from "lucide-react";
import { MODEL_PRICING } from "@/lib/pricing";

type SavedWorkload = {
  task: string;
  model: string;
};

type EvaluationStatus = "not-tested" | "pass" | "fail";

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

export default function EvaluatePage() {
  const [tasks, setTasks] = useState<string[]>(["Chat"]);
  const [selectedTask, setSelectedTask] = useState("Chat");
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationStatus>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedWorkloads = localStorage.getItem("tokenwise-workloads");

      if (savedWorkloads) {
        const parsed: SavedWorkload[] = JSON.parse(savedWorkloads);
        const uniqueTasks = [...new Set(parsed.map((item) => item.task).filter(Boolean))];

        if (uniqueTasks.length) {
          setTasks(uniqueTasks);
          setSelectedTask(uniqueTasks[0]);
        }
      }

      const savedEvaluations = localStorage.getItem("tokenwise-evaluations");

      if (savedEvaluations) {
        setEvaluations(JSON.parse(savedEvaluations));
      }
    } catch {
      setEvaluations({});
    }

    setLoaded(true);
  }, []);

  function updateEvaluation(model: string, status: EvaluationStatus) {
    const key = `${selectedTask}::${model}`;

    setEvaluations((previous) => {
      const updated = { ...previous, [key]: status };
      localStorage.setItem("tokenwise-evaluations", JSON.stringify(updated));
      return updated;
    });
  }

  const models = Object.keys(MODEL_PRICING);

  const passedCount = models.filter(
    (model) => evaluations[`${selectedTask}::${model}`] === "pass"
  ).length;

  const failedCount = models.filter(
    (model) => evaluations[`${selectedTask}::${model}`] === "fail"
  ).length;

  const pendingCount = models.length - passedCount - failedCount;

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-white">
        Loading evaluations...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link href="/compare" className="mb-8 inline-flex items-center gap-2 text-slate-400 hover:text-white">
          <ArrowLeft size={17} /> Back to comparison
        </Link>

        <div className="mt-6">
          <p className="text-xs font-bold tracking-widest text-emerald-400">
            TOKENWISE QUALITY VALIDATION
          </p>
          <h1 className="mt-3 text-3xl font-bold">Model Quality Testing</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">
            Test models using the same prompts and evaluation criteria. Record whether each model meets your quality requirements.
          </p>
        </div>

        <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <label className="text-sm text-slate-400" htmlFor="task">
            Select workload task
          </label>
          <select
            id="task"
            value={selectedTask}
            onChange={(event) => setSelectedTask(event.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white sm:max-w-sm"
          >
            {tasks.map((task) => (
              <option key={task} value={task}>{task}</option>
            ))}
          </select>
        </section>

        <section className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-500/30 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Passed</p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">{passedCount}</p>
          </div>
          <div className="rounded-xl border border-red-500/30 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Failed</p>
            <p className="mt-2 text-3xl font-bold text-red-400">{failedCount}</p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Not tested</p>
            <p className="mt-2 text-3xl font-bold">{pendingCount}</p>
          </div>
        </section>

        <section className="mt-8 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="mb-5 flex items-center gap-2">
            <ClipboardCheck className="text-emerald-400" />
            <h2 className="text-lg font-bold">Evaluation checklist</h2>
          </div>

          <p className="mb-5 text-xs text-slate-400">
            Run your own task-specific tests before recording a result. These statuses are your evaluations, not published benchmark scores.
          </p>

          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr>
                <th className="py-3">Model</th>
                <th className="py-3">Provider</th>
                <th className="py-3">Evaluation result</th>
              </tr>
            </thead>
            <tbody>
              {models.map((model) => {
                const status = evaluations[`${selectedTask}::${model}`] ?? "not-tested";

                return (
                  <tr key={model} className="border-b border-slate-800">
                    <td className="py-4 font-medium">{model}</td>
                    <td className="py-4 text-slate-400">{providers[model]}</td>
                    <td className="py-3">
                     <select
  value={status}
  onChange={(event) => updateEvaluation(model, event.target.value as EvaluationStatus)}
  className={`rounded-lg border p-2 font-medium ${
    status === "pass"
      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
      : status === "fail"
        ? "border-red-500/50 bg-red-500/10 text-red-400"
        : "border-slate-700 bg-slate-950 text-slate-300"
  }`}
>
  <option value="not-tested">Not tested</option>
  <option value="pass">Pass</option>
  <option value="fail">Fail</option>
</select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <div className="mt-6 rounded-xl border border-emerald-500/20 bg-slate-900 p-5">
          <div className="flex items-center gap-2 text-emerald-400">
            <ShieldCheck size={19} />
            <h2 className="font-semibold">Evaluation guidance</h2>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Use the same test prompts, expected answers, and quality criteria for every model. A Pass means it met your criteria for this task; it does not guarantee performance on every future request.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Evaluation results are saved in this browser on this device.
          </p>
        </div>
      </div>
    </main>
  );
}
