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
import { createClient } from "@/lib/supabase/client";

const modules = [
  { id: "sops", name: "SOP Library", icon: BookOpen },
  { id: "volunteers", name: "Volunteer Management", icon: Users },
  { id: "projects", name: "Projects", icon: FolderKanban },
  { id: "knowledge", name: "Knowledge Hub", icon: FileText },
];

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();

  const [step, setStep] = useState(1);
  const [organizationName, setOrganizationName] = useState("");
  const [selectedModules, setSelectedModules] = useState([
    "sops",
    "knowledge",
  ]);

  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function toggleModule(id: string) {
    setSelectedModules((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  async function finishOnboarding() {
    setSaving(true);
    setErrorMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setErrorMessage("You need to be signed in to create an organization.");
      setSaving(false);
      return;
    }

    const { error } = await supabase.from("organizations").insert({
      name: organizationName.trim(),
      user_id: user.id,
    });

    if (error) {
      setErrorMessage(error.message);
      setSaving(false);
      return;
    }

    router.push("/dashboard");
  }

  async function next() {
    if (step < 4) {
      setStep((current) => current + 1);
      return;
    }

    await finishOnboarding();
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
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </header>

        <section className="mt-8 rounded-3xl border border-white/10 bg-zinc-950 p-8 md:p-12">
          {step === 1 && (
            <div>
              <Building2 className="size-10 text-blue-400" />

              <h1 className="mt-8 text-4xl font-bold">
                Tell us about your organization
              </h1>

              <p className="mt-4 leading-7 text-zinc-400">
                We’ll personalize your workspace and recommendations.
              </p>

              <input
                value={organizationName}
                onChange={(event) =>
                  setOrganizationName(event.target.value)
                }
                placeholder="Example: PMI San Diego Chapter"
                className="mt-10 w-full rounded-xl border border-white/10 bg-black px-4 py-4 outline-none focus:border-blue-500"
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <Upload className="size-10 text-blue-400" />

              <h1 className="mt-8 text-4xl font-bold">
                Upload existing documents
              </h1>

              <p className="mt-4 leading-7 text-zinc-400">
                Add SOPs, policies, meeting notes, or templates.
                We’ll connect real document storage in the next sprint.
              </p>
            </div>
          )}

          {step === 3 && (
            <div>
              <FolderKanban className="size-10 text-blue-400" />

              <h1 className="mt-8 text-4xl font-bold">
                Choose your starting modules
              </h1>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {modules.map((module) => {
                  const Icon = module.icon;
                  const selected = selectedModules.includes(module.id);

                  return (
                    <button
                      key={module.id}
                      type="button"
                      onClick={() => toggleModule(module.id)}
                      className={`rounded-2xl border p-5 text-left ${
                        selected
                          ? "border-blue-500 bg-blue-600/10"
                          : "border-white/10 bg-black"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="size-5" />

                        {selected && (
                          <Check className="size-5 text-blue-400" />
                        )}
                      </div>

                      <p className="mt-5 font-semibold">{module.name}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <Check className="mx-auto size-12 text-emerald-400" />

              <h1 className="mt-8 text-4xl font-bold">
                Your workspace is ready
              </h1>

              <p className="mt-4 leading-7 text-zinc-400">
                OpsPilot will create a workspace for{" "}
                <span className="font-semibold text-white">
                  {organizationName}
                </span>
                .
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

          {errorMessage && (
            <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          <footer className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() =>
                setStep((current) => Math.max(1, current - 1))
              }
              disabled={step === 1 || saving}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-zinc-400 disabled:invisible"
            >
              <ArrowLeft className="size-4" />
              Back
            </button>

            <button
              type="button"
              onClick={next}
              disabled={!canContinue || saving}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700 disabled:opacity-40"
            >
              {saving
                ? "Creating workspace..."
                : step === 4
                  ? "Create Workspace"
                  : "Continue"}

              <ArrowRight className="size-4" />
            </button>
          </footer>
        </section>
      </div>
    </main>
  );
}