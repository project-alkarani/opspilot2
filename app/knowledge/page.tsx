"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Loader2,
  Plus,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type KnowledgeItem = {
  id: string;
  category: string;
  title: string;
  summary: string | null;
  content: string;
  status: string;
  source_type: string;
  created_at: string;
};

export default function KnowledgePage() {
  const supabase = createClient();

  const [organizationId, setOrganizationId] = useState("");
  const [organizationName, setOrganizationName] = useState("");

  const [items, setItems] = useState<KnowledgeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("fact");

  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadKnowledge();
  }, []);

  async function loadKnowledge() {
    setLoading(true);
    setErrorMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setErrorMessage("You need to sign in first.");
      setLoading(false);
      return;
    }

    const { data: organizations, error: organizationError } =
      await supabase
        .from("organizations")
        .select("id, name")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1);

    if (organizationError) {
      setErrorMessage(organizationError.message);
      setLoading(false);
      return;
    }

    const organization = organizations?.[0];

    if (!organization) {
      setErrorMessage("No organization found.");
      setLoading(false);
      return;
    }

    setOrganizationId(organization.id);
    setOrganizationName(organization.name);

    const { data, error } = await supabase
      .from("knowledge")
      .select(
        "id, category, title, summary, content, status, source_type, created_at",
      )
      .eq("organization_id", organization.id)
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setItems(data ?? []);
    setLoading(false);
  }

  async function createKnowledge(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim() || !organizationId) {
      return;
    }

    setSaving(true);
    setErrorMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setErrorMessage("You need to sign in.");
      setSaving(false);
      return;
    }

    const { error } = await supabase.from("knowledge").insert({
      organization_id: organizationId,
      category,
      title: title.trim(),
      content: content.trim(),
      source_type: "manual",
      status: "approved",
      confidence: 1,
      created_by: user.id,
    });

    if (error) {
      setErrorMessage(error.message);
      setSaving(false);
      return;
    }

    setTitle("");
    setContent("");
    setCategory("fact");

    await loadKnowledge();

    setSaving(false);
  }

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>

        <header className="mt-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-blue-600/15 p-3 text-blue-400">
              <BookOpen className="size-6" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-zinc-500">
                {organizationName || "OpsPilot"}
              </p>

              <h1 className="mt-1 text-4xl font-bold">
                Knowledge Hub
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            Store approved facts, decisions, policies, risks, events, and
            operational knowledge that OpsPilot can use later.
          </p>
        </header>

        {errorMessage && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <section className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <form
            onSubmit={createKnowledge}
            className="rounded-3xl border border-white/10 bg-zinc-950 p-6"
          >
            <div className="flex items-center gap-3">
              <Plus className="size-5 text-blue-400" />
              <h2 className="text-xl font-bold">
                Add organizational knowledge
              </h2>
            </div>

            <div className="mt-6">
              <label className="text-sm text-zinc-400">
                Category
              </label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="fact">Fact</option>
                <option value="decision">Decision</option>
                <option value="policy">Policy</option>
                <option value="event">Event</option>
                <option value="risk">Risk</option>
                <option value="vendor">Vendor</option>
                <option value="project">Project</option>
                <option value="meeting">Meeting</option>
                <option value="process">Process</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="text-sm text-zinc-400">
                Title
              </label>

              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Example: Annual Conference Schedule"
                className="mt-2 w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none placeholder:text-zinc-600 focus:border-blue-500"
              />
            </div>

            <div className="mt-5">
              <label className="text-sm text-zinc-400">
                Knowledge
              </label>

              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Example: The annual conference is normally held in October."
                rows={6}
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 outline-none placeholder:text-zinc-600 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={
                saving ||
                !title.trim() ||
                !content.trim()
              }
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700 disabled:opacity-40"
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <CheckCircle2 className="size-4" />
                  Save Knowledge
                </>
              )}
            </button>
          </form>

          <section className="rounded-3xl border border-white/10 bg-zinc-950">
            <div className="border-b border-white/10 p-6">
              <h2 className="text-xl font-bold">
                Organizational Knowledge
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                Approved knowledge for {organizationName || "this workspace"}.
              </p>
            </div>

            {loading ? (
              <div className="flex min-h-72 items-center justify-center text-zinc-400">
                <Loader2 className="mr-3 size-5 animate-spin" />
                Loading knowledge...
              </div>
            ) : items.length === 0 ? (
              <div className="flex min-h-72 flex-col items-center justify-center p-8 text-center">
                <BookOpen className="size-8 text-zinc-600" />

                <h3 className="mt-5 font-semibold">
                  No organizational knowledge yet
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
                  Add your first fact, decision, policy, event, or process
                  using the form.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {items.map((item) => (
                  <article key={item.id} className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="rounded-full bg-blue-600/15 px-3 py-1 text-xs font-medium capitalize text-blue-400">
                          {item.category}
                        </span>

                        <h3 className="mt-3 text-lg font-semibold">
                          {item.title}
                        </h3>
                      </div>

                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs capitalize text-emerald-400">
                        {item.status}
                      </span>
                    </div>

                    <p className="mt-4 leading-7 text-zinc-400">
                      {item.content}
                    </p>

                    <p className="mt-4 text-xs text-zinc-600">
                      Source: {item.source_type}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}
