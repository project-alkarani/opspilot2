import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  FilePlus2,
  Sparkles,
  Upload,
} from "lucide-react";

const capabilities = [
  "Analyze SOP quality",
  "Detect missing approval steps",
  "Suggest improvements",
  "Track document versions",
  "Remind teams when reviews are due",
  "Identify duplicate or conflicting processes",
];

export default function SopsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-8 text-white lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="text-sm text-zinc-400 transition hover:text-white"
        >
          ← Back to dashboard
        </Link>

        <header className="mt-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600/15 p-3 text-blue-400">
              <BookOpen className="size-6" />
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
                Operations knowledge
              </p>

              <h1 className="mt-1 text-4xl font-bold">SOP Library</h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-zinc-400">
            Create, organize, review, and improve your organization&apos;s
            standard operating procedures.
          </p>
        </header>

        <section className="mt-10 rounded-3xl border border-white/10 bg-zinc-950 p-8 text-center lg:p-14">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white/5">
            <BookOpen className="size-8 text-zinc-300" />
          </div>

          <h2 className="mt-6 text-2xl font-bold">No SOPs yet</h2>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-zinc-400">
            Start by uploading an existing SOP, creating one manually, or
            generating a first draft with AI.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-5 py-3 font-semibold transition hover:bg-zinc-800">
              <Upload className="size-4" />
              Upload SOP
            </button>

            <button className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-5 py-3 font-semibold transition hover:bg-zinc-800">
              <FilePlus2 className="size-4" />
              Create SOP
            </button>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700">
              <Sparkles className="size-4" />
              Generate with AI
            </button>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-zinc-950 p-8">
          <h2 className="text-xl font-bold">What OpsPilot can do</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {capabilities.map((capability) => (
              <div
                key={capability}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-4"
              >
                <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />
                <span className="text-zinc-300">{capability}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}