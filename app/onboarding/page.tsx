"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  FileText,
  FolderKanban,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";

const modules = [
  {
    id: "sops",
    name: "SOP Library",
    description: "Create, review, and maintain operating procedures.",
    icon: BookOpen,
  },
  {
    id: "volunteers",
    name: "Volunteer Management",
    description: "Manage onboarding, roles, and training progress.",
    icon: Users,
  },
  {
    id: "projects",
    name: "Projects",
    description: "Track recurring initiatives, milestones, and risks.",
    icon: FolderKanban,
  },
  {
    id: "knowledge",
    name: "Knowledge Hub",
    description: "Preserve policies, decisions, and lessons learned.",
    icon: FileText,
  },
];

export default function OnboardingPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [organizationName, setOrganizationName] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "sops",
    "knowledge",
  ]);

  const progress = (step / 4) * 100;

  function toggleModule(moduleId: string) {
    setSelectedModules((current) =>
      current.includes(moduleId)
        ? current.filter((id) => id !== moduleId)
        : [...current, moduleId],
    );
  }

  function handleFileSelection(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    setFiles(selectedFiles.map((file) => file.name));
  }

  function goNext() {
    if (step < 4) {
      setStep((current) => current + 1);
      return;
    }

    router.push("/dashboard");
  }

  function goBack() {
    if (step > 1) {
      setStep((current) => current - 1);
    }
  }

  const canContinue =
    step === 1
      ? organizationName.trim().length > 0
      : step === 3
        ? selectedModules.length > 0
        : true;

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <header>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
                OpsPilot Setup
              </p>

              <p className="mt-2 text-sm text-zinc-400">
                Step {step} of 4
              </p>
            </div>

            <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
              <Sparkles className="size-6" />
            </div>
          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </header>

        <section className="mt-8 rounded-3xl border border-white/10 bg-zinc-950 p-8 md:p-12">
          {step === 1 && (
            <div>
              <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
                <Building2 className="size-7" />
              </div>

              <h1 className="mt-8 text-4xl font-bold">
                Tell us about your organization
              </h1>

              <p className="mt-4 leading-7 text-zinc-400">
                We’ll personalize your workspace and recommendations around
                your organization.
              </p>

              <label
                htmlFor="organizationName"
                className="mt-10 block text-sm font-medium text-zinc-300"
              >
                Organization name
              </label>

              <input
                id="organizationName"
                value={organizationName}
                onChange={(event) =>
                  setOrganizationName(event.target.value)
                }
                placeholder="Example: PMI San Diego Chapter"
                className="mt-3 w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
                <Upload className="size-7" />
              </div>

              <h1 className="mt-8 text-4xl font-bold">
                Upload existing documents
              </h1>

              <p className="mt-4 leading-7 text-zinc-400">
                Add SOPs, policies, meeting notes, or templates. This is
                optional during the prototype stage.
              </p>

              <label className="mt-10 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-black/40 px-6 py-12 text-center transition hover:border-blue-500">
                <Upload className="size-8 text-zinc-400" />

                <span className="mt-4 font-semibold">
                  Choose files to upload
                </span>

                <span className="mt-2 text-sm text-zinc-500">
                  PDF, Word, Excel, or text files
                </span>

                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileSelection}
                />
              </label>

              {files.length > 0 && (
                <div className="mt-6 space-y-3">
                  {files.map((file) => (
                    <div
                      key={file}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black p-4"
                    >
                      <FileText className="size-5 text-blue-400" />
                      <span className="text-sm text-zinc-300">{file}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
                <FolderKanban className="size-7" />
              </div>

              <h1 className="mt-8 text-4xl font-bold">
                Choose your starting modules
              </h1>

              <p className="mt-4 leading-7 text-zinc-400">
                Select the areas your organization wants to manage first.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {modules.map((module) => {
                  const Icon = module.icon;
                  const selected = selectedModules.includes(module.id);

                  return (
                    <button
                      key={module.id}
                      type="button"
                      onClick={() => toggleModule(module.id)}
                      className={`rounded-2xl border p-5 text-left transition ${
                        selected
                          ? "border-blue-500 bg-blue-600/10"
                          : "border-white/10 bg-black hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="rounded-xl bg-white/5 p-3">
                          <Icon className="size-5" />
                        </div>

                        <div
                          className={`flex size-6 items-center justify-center rounded-full border ${
                            selected
                              ? "border-blue-500 bg-blue-600"
                              : "border-white/20"
                          }`}
                        >
                          {selected && <Check className="size-4" />}
                        </div>
                      </div>

                      <h2 className="mt-5 font-semibold">{module.name}</h2>

                      <p className="mt-2 text-sm leading-6 text-zinc-500">
                        {module.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <Check className="size-8" />
              </div>

              <h1 className="mt-8 text-4xl font-bold">
                Your workspace is ready
              </h1>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-zinc-400">
                OpsPilot has prepared a workspace for{" "}
                <span className="font-semibold text-white">
                  {organizationName}
                </span>
                . You can now begin adding SOPs, projects, volunteers, and
                operational knowledge.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-black p-6 text-left">
                <p className="text-sm font-medium text-zinc-300">
                  Selected modules
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedModules.map((moduleId) => {
                    const module = modules.find(
                      (item) => item.id === moduleId,
                    );

                    return (
                      <span
                        key={moduleId}
                        className="rounded-full bg-white/10 px-3 py-2 text-sm text-zinc-300"
                      >
                        {module?.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <footer className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 1}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-zinc-400 transition hover:bg-white/5 hover:text-white disabled:invisible"
            >
              <ArrowLeft className="size-4" />
              Back
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={!canContinue}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {step === 4 ? "Open Dashboard" : "Continue"}
              <ArrowRight className="size-4" />
            </button>
          </footer>
        </section>
      </div>
    </main>
  );
}