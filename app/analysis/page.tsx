"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  FileSearch,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

const findings = [
  {
    title: "Missing process owners",
    description:
      "Several SOPs do not identify who is responsible for execution.",
    count: 14,
    severity: "high",
    icon: ShieldAlert,
  },
  {
    title: "Outdated procedures",
    description:
      "These documents have not been reviewed within the expected cycle.",
    count: 8,
    severity: "high",
    icon: AlertTriangle,
  },
  {
    title: "Duplicate processes",
    description:
      "Multiple documents appear to describe the same workflow.",
    count: 6,
    severity: "medium",
    icon: FileSearch,
  },
  {
    title: "Healthy procedures",
    description:
      "These SOPs contain owners, review dates, and clear steps.",
    count: 23,
    severity: "healthy",
    icon: CheckCircle2,
  },
];

export default function AnalysisPage() {
  const searchParams = useSearchParams();
  const fileName = searchParams.get("file") ?? "Uploaded SOP";

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="text-sm text-zinc-400 hover:text-white"
        >
          ← Back to dashboard
        </Link>

        <header className="mt-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-blue-600/15 p-3 text-blue-400">
              <Sparkles className="size-6" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-zinc-500">
                Operational intelligence
              </p>

              <h1 className="mt-1 text-4xl font-bold">
                Analysis for {fileName}
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            OpsPilot reviewed this document and identified operational risks,
            gaps, and improvement opportunities.
          </p>
        </header>

        <section className="mt-10 rounded-3xl border border-white/10 bg-zinc-950 p-8">
          <p className="text-sm text-zinc-500">Document reviewed</p>
          <p className="mt-2 truncate text-2xl font-bold">{fileName}</p>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full w-full rounded-full bg-blue-600" />
          </div>

          <p className="mt-3 text-sm text-emerald-400">
            Analysis completed successfully
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {findings.map((finding) => {
            const Icon = finding.icon;

            const styles =
              finding.severity === "high"
                ? "border-red-500/20 bg-red-500/5 text-red-400"
                : finding.severity === "medium"
                  ? "border-amber-500/20 bg-amber-500/5 text-amber-400"
                  : "border-emerald-500/20 bg-emerald-500/5 text-emerald-400";

            return (
              <article
                key={finding.title}
                className="rounded-2xl border border-white/10 bg-zinc-950 p-6"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className={`rounded-xl border p-3 ${styles}`}>
                    <Icon className="size-5" />
                  </div>

                  <span className="text-3xl font-bold">{finding.count}</span>
                </div>

                <h2 className="mt-6 text-xl font-semibold">{finding.title}</h2>

                <p className="mt-3 leading-7 text-zinc-400">
                  {finding.description}
                </p>

                <button className="mt-6 text-sm font-semibold text-blue-400 hover:text-blue-300">
                  Review findings →
                </button>
              </article>
            );
          })}
        </section>

        <section className="mt-8 rounded-3xl border border-blue-500/20 bg-blue-600/10 p-8">
          <div className="flex items-start gap-4">
            <Sparkles className="mt-1 size-6 shrink-0 text-blue-400" />

            <div>
              <h2 className="text-xl font-semibold">
                AI Chief of Staff recommendation
              </h2>

              <p className="mt-3 max-w-3xl leading-7 text-zinc-300">
                Start by assigning owners to unidentified procedures. Then
                review outdated SOPs and merge duplicate workflows.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}