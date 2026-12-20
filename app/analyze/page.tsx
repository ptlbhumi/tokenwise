
"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Trash2, Sparkles, Zap, ShieldCheck } from "lucide-react";

type Workload = {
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

const providers: Record<string, string[]> = {
  OpenAI: ["GPT-5.2", "GPT-5 mini", "GPT-5 nano"],
  Anthropic: ["Claude Opus 4.5", "Claude Sonnet 4.5", "Claude Haiku 4.5"],
  Google: ["Gemini 3 Pro", "Gemini 2.5 Flash", "Gemini 2.5 Flash-Lite"],
  Mistral: ["Mistral Large", "Mistral Small", "Ministral 3B"],
  DeepSeek: ["DeepSeek V3.2", "DeepSeek Chat", "DeepSeek Reasoner"],
  Groq: ["Llama 4 Maverick", "Llama 3.3 70B", "Llama 3.1 8B"],
};

const tasks = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
  "Code generation",
  "RAG / Q&A",
  "Agentic / Multi-step",
];

const initialWorkload: Workload = {
  id: 1,
  provider: "OpenAI",
  model: "GPT-5.2",
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  task: "Chat",
  quality: "good",
  cacheShare: 30,
  batchShare: 20,
};

export default function AnalyzePage() {
  const [workloads, setWorkloads] = useState<Workload[]>([initialWorkload]);
  const [restored, setRestored] = useState(false);
  const [description, setDescription] = useState("");
  const [notice, setNotice] = useState("");

  // Restore saved workloads
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tokenwise-workloads");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWorkloads(parsed);
        }
      }
    } catch {
      setNotice("Saved data could not be restored. You can enter your workloads manually.");
    }
    setRestored(true);
  }, []);

  // Save workloads automatically
  useEffect(() => {
    if (restored) {
      localStorage.setItem("tokenwise-workloads", JSON.stringify(workloads));
    }
  }, [workloads, restored]);

  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string | number
  ) {
    setWorkloads((previous) =>
      previous.map((item) => {
        if (item.id !== id) return item;

        const updated = { ...item, [field]: value };

        if (field === "provider") {
          updated.model = providers[String(value)][0];
        }

        return updated;
      })
    );
  }

  function addWorkload() {
    setWorkloads((previous) => [
      ...previous,
      {
        ...initialWorkload,
        id: Date.now(),
        provider: "OpenAI",
        model: providers.OpenAI[0],
      },
    ]);
  }

  function removeWorkload(id: number) {
    if (workloads.length === 1) {
      setNotice("You need at least one workload to continue.");
      return;
    }
    setWorkloads((previous) => previous.filter((item) => item.id !== id));
  }

  function continueToResults() {
    const invalid = workloads.some(
      (item) =>
        item.requests <= 0 ||
        item.inputTokens < 0 ||
        item.outputTokens < 0 ||
        item.cacheShare < 0 ||
        item.cacheShare > 100 ||
        item.batchShare < 0 ||
        item.batchShare > 100
    );

    if (invalid) {
      setNotice("Please check your workload values. Requests must be positive and percentages must be between 0 and 100.");
      return;
    }

    sessionStorage.setItem("tokenwise-workloads", JSON.stringify(workloads));
    window.location.href = "/results";
  }

  return (
    <main className="min-h-screen bg-[#080D18] text-white">
      {/* Header */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 lg:px-12">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 font-black text-[#08130F]">
            T
          </div>
          <span className="text-xl font-bold">
            token<span className="text-emerald-400">wise</span>
          </span>
        </a>
        <a href="/" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft size={16} /> Back to home
        </a>
      </nav>

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        {/* Heading */}
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs text-emerald-300">
            <Sparkles size={14} /> AI COST ANALYZER
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Understand your <span className="text-emerald-400">AI costs.</span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Tell us how your application uses AI. We'll identify potential
            savings through smarter models, caching, batching and routing.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-10 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/3 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs text-slate-400">Step 1 of 3</span>
        </div>

        {/* AI intake */}
        <section className="mb-8 rounded-2xl border border-emerald-400/20 bg-[#101827] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
              <Sparkles size={21} />
            </div>
            <div>
              <h2 className="font-bold">Describe your AI workload</h2>
              <p className="mt-1 text-xs text-slate-400">Plain-English intake</p>
            </div>
            <span className="ml-auto rounded-lg border border-emerald-400/20 px-3 py-1 text-xs text-emerald-300">
              AI feature
            </span>
          </div>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={4000}
            placeholder="Example: We run a customer support chatbot using GPT-5, handling 40,000 requests monthly. Each request has around 2,000 input tokens and 500 output tokens. We also run nightly ticket summarisation..."
            className="mt-6 min-h-32 w-full resize-y rounded-xl border border-white/10 bg-[#080D18] p-4 text-sm leading-7 text-white outline-none placeholder:text-slate-600 focus:border-emerald-400"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Describe your models, traffic and tasks in your own words.
            </p>
            <span className="text-xs text-slate-500">
              {description.length}/4000
            </span>
          </div>

          <button
            type="button"
            disabled={!description.trim()}
            onClick={() =>
              setNotice("AI extraction will be connected through a secure server endpoint in the next development step. You can use the manual form below now.")
            }
            className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-400/30 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles size={16} /> Extract workload with AI
          </button>
        </section>

        {/* Manual workloads */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Your workloads</h2>
            <p className="mt-2 text-sm text-slate-400">
              Add every AI task your application performs.
            </p>
          </div>

          <button
            onClick={addWorkload}
            className="flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-3 text-sm font-bold text-[#08130F] transition hover:bg-emerald-300"
          >
            <Plus size={17} /> Add workload
          </button>
        </div>

        {workloads.map((item, index) => (
          <section
            key={item.id}
            className="mb-6 rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-8"
          >
            <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 font-bold text-emerald-400">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-bold">Workload {index + 1}</h3>
                  <p className="text-xs text-slate-500">AI usage details</p>
                </div>
              </div>

              <button
                onClick={() => removeWorkload(item.id)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-400 transition hover:bg-red-400/10"
              >
                <Trash2 size={15} /> Remove
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* Provider */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  AI provider
                </span>
                <select
                  value={item.provider}
                  onChange={(event) =>
                    updateWorkload(item.id, "provider", event.target.value)
                  }
                  className="form-select"
                >
                  {Object.keys(providers).map((provider) => (
                    <option key={provider} value={provider}>{provider}</option>
                  ))}
                </select>
              </label>

              {/* Model */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Current model
                </span>
                <select
                  value={item.model}
                  onChange={(event) =>
                    updateWorkload(item.id, "model", event.target.value)
                  }
                  className="form-select"
                >
                  {providers[item.provider].map((model) => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </label>

              {/* Requests */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Requests per month
                </span>
                <input
                  type="number"
                  min="1"
                  value={item.requests}
                  onChange={(event) =>
                    updateWorkload(item.id, "requests", Number(event.target.value))
                  }
                  className="form-input"
                />
              </label>

              {/* Input tokens */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Average input tokens / request
                </span>
                <input
                  type="number"
                  min="0"
                  value={item.inputTokens}
                  onChange={(event) =>
                    updateWorkload(item.id, "inputTokens", Number(event.target.value))
                  }
                  className="form-input"
                />
              </label>

              {/* Output tokens */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Average output tokens / request
                </span>
                <input
                  type="number"
                  min="0"
                  value={item.outputTokens}
                  onChange={(event) =>
                    updateWorkload(item.id, "outputTokens", Number(event.target.value))
                  }
                  className="form-input"
                />
              </label>

              {/* Task */}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Task type
                </span>
                <select
                  value={item.task}
                  onChange={(event) =>
                    updateWorkload(item.id, "task", event.target.value)
                  }
                  className="form-select"
                >
                  {tasks.map((task) => (
                    <option key={task} value={task}>{task}</option>
                  ))}
                </select>
              </label>

              {/* Quality */}
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Quality requirement
                </span>
                <select
                  value={item.quality}
                  onChange={(event) =>
                    updateWorkload(item.id, "quality", event.target.value)
                  }
                  className="form-select"
                >
                  <option value="frontier">Must stay frontier</option>
                  <option value="good">Good enough is fine</option>
                  <option value="cheapest">Cheapest that works</option>
                </select>
              </label>

              {/* Caching */}
              <label className="block">
                <span className="mb-2 flex items-center justify-between text-sm font-medium text-slate-300">
                  Repeated input prefix
                  <span className="font-bold text-emerald-400">{item.cacheShare}%</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.cacheShare}
                  onChange={(event) =>
                    updateWorkload(item.id, "cacheShare", Number(event.target.value))
                  }
                  className="w-full accent-emerald-400"
                />
                <span className="mt-2 block text-xs text-slate-500">
                  Shared system prompts or context
                </span>
              </label>

              {/* Batch */}
              <label className="block">
                <span className="flex items-center justify-between text-sm font-medium text-slate-300">
                  Requests that can wait 24 hours
                  <span className="font-bold text-emerald-400">{item.batchShare}%</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.batchShare}
                  onChange={(event) =>
                    updateWorkload(item.id, "batchShare", Number(event.target.value))
                  }
                  className="mt-3 w-full accent-emerald-400"
                />
                <span className="mt-2 block text-xs text-slate-500">
                  Traffic suitable for batch processing
                </span>
              </label>
            </div>
          </section>
        ))}

        {/* Notice */}
        {notice && (
          <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-300">
            {notice}
            <button onClick={() => setNotice("")} className="ml-3 underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Trust notes */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101827] p-4">
            <ShieldCheck className="shrink-0 text-emerald-400" size={21} />
            <div>
              <p className="text-sm font-semibold">Your data stays in your browser</p>
              <p className="mt-1 text-xs text-slate-500">Workload form saved locally.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101827] p-4">
            <Zap className="shrink-0 text-emerald-400" size={21} />
            <div>
              <p className="text-sm font-semibold">Multiple workloads supported</p>
              <p className="mt-1 text-xs text-slate-500">Analyze different AI tasks together.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end border-t border-white/10 pt-7">
          <p className="mb-4 text-right text-xs text-slate-500">
            {workloads.length} workload{workloads.length === 1 ? "" : "s"} ready for analysis
          </p>
          <button
            onClick={continueToResults}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-400 px-8 py-4 font-bold text-[#08130F] transition hover:bg-emerald-300 sm:w-auto"
          >
            Continue to cost analysis <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </main>
  );
}
