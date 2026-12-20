
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TrendingDown,
  DollarSign,
  Zap,
  Activity,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  calculateWorkloadCost,
  WorkloadInput,
} from "@/lib/pricing";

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

type Result = ReturnType<typeof calculateWorkloadCost> & {
  id: number;
  model: string;
  provider: string;
  task: string;
};

export default function ResultsPage() {
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved =
        sessionStorage.getItem("tokenwise-workloads") ||
        localStorage.getItem("tokenwise-workloads");

      if (!saved) {
        setError("No workload data found. Please enter your workloads first.");
        setLoaded(true);
        return;
      }

      const workloads: Workload[] = JSON.parse(saved);

      if (!Array.isArray(workloads) || workloads.length === 0) {
        throw new Error("No valid workloads found.");
      }

      const calculated = workloads.map((item) => {
        const input: WorkloadInput = {
          model: item.model,
          requestsPerMonth: item.requests,
          inputTokens: item.inputTokens,
          outputTokens: item.outputTokens,
          repeatedInputPercent: item.cacheShare,
          batchableRequestsPercent: item.batchShare,
        };

        return {
          ...calculateWorkloadCost(input),
          id: item.id,
          model: item.model,
          provider: item.provider,
          task: item.task,
        };
      });

      setResults(calculated);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate workload costs."
      );
    }

    setLoaded(true);
  }, []);

  const totalCurrent = results.reduce(
    (sum, item) => sum + item.currentCost,
    0
  );

  const totalOptimized = results.reduce(
    (sum, item) => sum + item.optimizedCost,
    0
  );

  const totalSavings = totalCurrent - totalOptimized;

  const savingsPercentage =
    totalCurrent > 0 ? (totalSavings / totalCurrent) * 100 : 0;

  const chartData = results.map((item, index) => ({
    name: `Workload ${index + 1}`,
    current: item.currentCost,
    optimized: item.optimizedCost,
  }));

 
  function downloadFile(content: string, filename: string, type: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadReport() {
    const report = {
      generatedAt: new Date().toISOString(),
      currency: "USD",
      pricingType: "Illustrative demo estimates",
      summary: {
        currentMonthlyCost: totalCurrent,
        optimizedMonthlyCost: totalOptimized,
        potentialMonthlySavings: totalSavings,
        savingsPercentage,
      },
      workloads: results,
    };

    downloadFile(
      JSON.stringify(report, null, 2),
      "tokenwise-report.json",
      "application/json"
    );
  }

  function downloadCSV() {
    const headers = [
      "Workload",
      "Provider",
      "Model",
      "Task",
      "Current Cost",
      "Optimized Cost",
      "Potential Savings",
      "Savings Percentage",
      "Cache Savings",
      "Batch Savings",
    ];

    const rows = results.map((item, index) => [
      `Workload ${index + 1}`,
      item.provider,
      item.model,
      item.task,
      item.currentCost.toFixed(2),
      item.optimizedCost.toFixed(2),
      item.potentialSavings.toFixed(2),
      item.savingsPercentage.toFixed(2),
      item.cacheSavings.toFixed(2),
      item.batchSavings.toFixed(2),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    downloadFile(
      csv,
      "tokenwise-report.csv",
      "text/csv;charset=utf-8"
    );
  }

  
function downloadPDF() {
  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    setError("Please allow pop-ups to generate your PDF report.");
    return;
  }

  const workloadRows = results
    .map(
      (item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${item.provider}</td>
          <td>${item.model}</td>
          <td>${item.task}</td>
          <td>$${item.currentCost.toFixed(2)}</td>
          <td>$${item.optimizedCost.toFixed(2)}</td>
          <td>$${item.potentialSavings.toFixed(2)}</td>
        </tr>
      `
    )
    .join("");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>TokenWise Cost Report</title>
        <style>
          * { box-sizing: border-box; }
          body {
            font-family: Arial, sans-serif;
            color: #172033;
            padding: 25px;
            font-size: 13px;
          }
          h1 { color: #059669; font-size: 30px; }
          .note { color: #92400e; font-size: 11px; }
          .summary {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            margin: 25px 0;
          }
          .box {
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 8px;
          }
          .box p { color: #64748b; margin: 0; }
          .box h2 { margin: 8px 0 0; font-size: 21px; }
          table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            margin-top: 18px;
            font-size: 10px;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 9px 5px;
            text-align: left;
            overflow-wrap: anywhere;
          }
          th { background: #ecfdf5; }
          footer {
            margin-top: 30px;
            color: #64748b;
            font-size: 10px;
            line-height: 1.5;
          }
         @page {
  size: landscape;
  margin: 12mm;
}
          @media print {
            body { padding: 0; }
            tr { page-break-inside: avoid; }
          }
        </style>
      </head>
      <body>
        <h1>TokenWise</h1>
        <h2>AI Cost Optimization Report</h2>
        <p>Generated: ${new Date().toLocaleString()}</p>
        <p class="note">
          Illustrative demo estimates. Actual costs and savings may vary.
        </p>
        <div class="summary">
          <div class="box">
            <p>Current Monthly Cost</p>
            <h2>$${totalCurrent.toFixed(2)}</h2>
          </div>
          <div class="box">
            <p>Optimized Monthly Cost</p>
            <h2>$${totalOptimized.toFixed(2)}</h2>
          </div>
          <div class="box">
            <p>Potential Monthly Savings</p>
            <h2>$${totalSavings.toFixed(2)}</h2>
          </div>
          <div class="box">
            <p>Estimated Savings</p>
            <h2>${savingsPercentage.toFixed(2)}%</h2>
          </div>
        </div>
        <h2>Workload Breakdown</h2>
        <table>
          <thead>
            <tr>
              <th style="width:6%">No.</th>
              <th style="width:13%">Provider</th>
              <th style="width:15%">Model</th>
              <th style="width:13%">Task</th>
              <th style="width:14%">Current Cost</th>
              <th style="width:14%">Optimized Cost</th>
              <th style="width:15%">Savings</th>
            </tr>
          </thead>
          <tbody>${workloadRows}</tbody>
        </table>
        <footer>
          This report uses illustrative model pricing and optimization
          assumptions. It is not a live provider quote or a guarantee
          of actual savings.
        </footer>
      </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();

  setTimeout(() => {
    printWindow.print();
  }, 700);
}



  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#080D18] p-10 text-white">
        Calculating your AI costs...
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#080D18] p-8 text-white">
        <div className="mx-auto mt-20 max-w-xl rounded-2xl border border-white/10 bg-[#101827] p-8">
          <h1 className="text-2xl font-bold">Unable to generate report</h1>
          <p className="mt-4 text-slate-400">{error}</p>
          <Link
            href="/analyze"
            className="mt-7 inline-block rounded-xl bg-emerald-400 px-6 py-3 font-bold text-black"
          >
            Return to analyzer
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080D18] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">

        <nav className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link href="/" className="text-xl font-bold">
            token<span className="text-emerald-400">wise</span>
          </Link>

          <Link
            href="/analyze"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
          >
            <ArrowLeft size={16} /> Edit workloads
          </Link>
        </nav>

        <section className="mb-10 mt-12">
          <p className="text-sm font-semibold tracking-widest text-emerald-400">
            YOUR ANALYSIS RESULTS
          </p>

          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            Your AI cost report
          </h1>

          <p className="mt-4 text-slate-400">
            Your estimated monthly AI expenditure and optimization opportunities.
          </p>

          <p className="mt-3 text-xs text-amber-300">
            Demo estimates based on illustrative model pricing and optimization assumptions.
          </p>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Current monthly cost</p>
              <DollarSign className="text-slate-400" />
            </div>
            <h2 className="mt-5 text-3xl font-bold">
              ${totalCurrent.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Optimized monthly cost</p>
              <Zap className="text-emerald-400" />
            </div>
            <h2 className="mt-5 text-3xl font-bold text-emerald-400">
              ${totalOptimized.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </h2>
          </div>

          <div className="rounded-2xl border border-emerald-400/30 bg-[#101827] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">Potential monthly savings</p>
              <TrendingDown className="text-emerald-400" />
            </div>
            <h2 className="mt-5 text-3xl font-bold text-emerald-400">
              ${totalSavings.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </h2>
            <p className="mt-2 text-sm text-emerald-400">
              {savingsPercentage.toFixed(2)}% estimated savings
            </p>
          </div>

        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Activity className="text-emerald-400" />
            <h2 className="text-xl font-bold">Cost comparison</h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Current versus optimized estimated monthly costs.
          </p>

          <div className="mt-8 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#293548" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#101827",
                    border: "1px solid #334155",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                  formatter={(value) => [
                    `$${Number(value).toFixed(2)}`,
                    "Cost",
                  ]}
                />
                <Bar
                  dataKey="current"
                  name="Current cost"
                  fill="#64748b"
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="optimized"
                  name="Optimized cost"
                  fill="#34d399"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-8">
          <h2 className="text-xl font-bold">Workload breakdown</h2>

          <div className="mt-6 space-y-4">
            {results.map((item, index) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/10 bg-[#080D18] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">
                      Workload {index + 1}: {item.task}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.provider} · {item.model}
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
                    {item.savingsPercentage.toFixed(2)}% savings
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Current</p>
                    <p className="mt-1 font-semibold">
                      ${item.currentCost.toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Optimized</p>
                    <p className="mt-1 font-semibold text-emerald-400">
                      ${item.optimizedCost.toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Cache savings</p>
                    <p className="mt-1 font-semibold">
                      ${item.cacheSavings.toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Batch savings</p>
                    <p className="mt-1 font-semibold">
                      ${item.batchSavings.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-8">
          <h2 className="text-xl font-bold">Optimization recommendations</h2>

          <div className="mt-6 space-y-5">
            <div>
              <h3 className="font-semibold text-emerald-400">
                Prompt caching
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Reuse repeated prompt prefixes where supported by your provider and model.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-emerald-400">
                Batch processing
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Consider batch APIs for workloads that do not need immediate responses.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-emerald-400">
                Model selection
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Evaluate lower-cost models against your quality requirements before switching.
              </p>
            </div>
          </div>
        </section>

        

<div className="mt-8 flex flex-wrap gap-4">
  <button
    onClick={downloadReport}
    className="flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-4 font-bold text-[#08130F] hover:bg-emerald-300"
  >
    <Download size={18} /> Download JSON
  </button>

  <button
    onClick={downloadCSV}
    className="flex items-center gap-2 rounded-xl border border-white/10 px-6 py-4 font-semibold text-white hover:bg-white/5"
  >
    <Download size={18} /> Download CSV
  </button>

  <button
    onClick={downloadPDF}
    className="flex items-center gap-2 rounded-xl border border-white/10 px-6 py-4 font-semibold text-white hover:bg-white/5"
  >
    <Download size={18} /> Download PDF
  </button>

  <Link
    href="/analyze"
    className="rounded-xl border border-white/10 px-6 py-4 font-semibold text-white hover:bg-white/5"
  >
    Analyze another workload
  </Link>

  <Link
    href="/compare"
    className="rounded-xl bg-emerald-500 px-6 py-4 font-bold text-slate-950 transition hover:bg-emerald-400"
  >
    Compare Models
  </Link>
</div>





      </div>
    </main>
  );
}
