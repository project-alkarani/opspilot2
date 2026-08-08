"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Bell,
  BookOpen,
  Bot,
  Building2,
  FileSearch,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Library,
  Plus,
  Search,
  Settings,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    active: true,
  },
  {
    label: "AI Chief of Staff",
    icon: Bot,
    href: "/chief",
  },
  {
    label: "SOP Library",
    icon: BookOpen,
    href: "/sops",
  },
  {
    label: "Projects",
    icon: FolderKanban,
    href: "/projects",
  },
  {
    label: "Vendors",
    icon: Building2,
    href: "/vendors",
  },
  {
    label: "Volunteers",
    icon: Users,
    href: "/volunteers",
  },
  {
    label: "Knowledge Hub",
    icon: Library,
    href: "/knowledge",
  },
  {
    label: "Contracts",
    icon: FileText,
    href: "/contracts",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

const quickActions = [
  {
    title: "Upload SOP",
    description: "Add an existing process document.",
    icon: Upload,
    href: "/sops/upload",
  },
  {
    title: "Analyze Organization",
    description: "Review documents for gaps and risks.",
    icon: FileSearch,
    href: "/analysis",
  },
  {
    title: "Create Project",
    description: "Start a new operational initiative.",
    icon: Plus,
    href: "/projects",
  },
  {
    title: "Continue Setup",
    description: "Complete organization onboarding.",
    icon: Sparkles,
    href: "/onboarding",
  },
];

const workspaceCards = [
  {
    title: "Active Projects",
    description: "No project data yet",
    icon: FolderKanban,
    href: "/projects",
  },
  {
    title: "SOP Library",
    description: "No SOP data yet",
    icon: BookOpen,
    href: "/sops",
  },
  {
    title: "Vendors",
    description: "No vendor data yet",
    icon: Building2,
    href: "/vendors",
  },
  {
    title: "Volunteers",
    description: "No volunteer data yet",
    icon: Users,
    href: "/volunteers",
  },
];

type ChatMessage = {
  role: "assistant" | "user";
  text: string;
};

export default function DashboardPage() {
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Welcome to OpsPilot. Complete your setup or upload an SOP, and I’ll begin identifying operational risks and priorities.",
    },
  ]);

  function submitMessage() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      return;
    }

    setConversation((current) => [
      ...current,
      {
        role: "user",
        text: trimmedMessage,
      },
      {
        role: "assistant",
        text: "This is a prototype response. After your organization’s documents and data are connected, I’ll answer using that operational context.",
      },
    ]);

    setMessage("");
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-zinc-950 lg:block">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex size-11 items-center justify-center rounded-xl bg-white/10">
            <Sparkles className="size-5" />
          </div>

          <span className="text-xl font-bold">OpsPilot</span>
        </div>

        <nav className="space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  item.active
                    ? "bg-white/10 text-white"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="size-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-full bg-white font-bold text-black">
            AR
          </div>

          <div>
            <p className="text-sm font-semibold">Alka Rani</p>
            <p className="text-xs text-zinc-500">Administrator</p>
          </div>
        </div>
      </aside>

      <main className="lg:ml-72">
        <header className="flex min-h-20 items-center justify-between border-b border-white/10 px-6 py-4 lg:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Overview
            </p>
            <h1 className="mt-1 text-2xl font-bold">Welcome back, Alka</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 md:flex">
              <Search className="size-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search..."
                className="w-52 bg-transparent text-sm outline-none placeholder:text-zinc-500"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="rounded-xl p-3 text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <Bell className="size-5" />
            </button>

            <div className="flex size-11 items-center justify-center rounded-full bg-white font-bold text-black">
              AR
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-8">
          <section className="rounded-3xl border border-blue-500/20 bg-blue-600/10 p-6 lg:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-2 text-blue-400">
                  <Sparkles className="size-5" />
                  <span className="text-sm font-semibold">
                    Workspace setup
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold">
                  Complete your OpsPilot workspace
                </h2>

                <p className="mt-2 max-w-2xl leading-7 text-zinc-300">
                  Add your organization details and upload your first SOP to
                  unlock operational analysis and AI recommendations.
                </p>
              </div>

              <Link
                href="/onboarding"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
              >
                Continue Setup
              </Link>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-bold">Quick actions</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition hover:border-blue-500/50 hover:bg-zinc-900"
                  >
                    <div className="flex size-11 items-center justify-center rounded-xl bg-white/5">
                      <Icon className="size-5" />
                    </div>

                    <h3 className="mt-5 font-semibold">{action.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                      {action.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {workspaceCards.map((card) => {
              const Icon = card.icon;

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="rounded-2xl border border-white/10 bg-zinc-950 p-6 transition hover:bg-zinc-900"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-zinc-400">{card.title}</p>
                      <p className="mt-3 font-semibold text-zinc-300">
                        {card.description}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black p-3">
                      <Icon className="size-5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
            <article className="rounded-3xl border border-white/10 bg-zinc-950">
              <div className="border-b border-white/10 p-6">
                <h2 className="text-xl font-bold">Recent activity</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Updates from across your organization
                </p>
              </div>

              <div className="flex min-h-72 flex-col items-center justify-center p-8 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-white/5">
                  <FileText className="size-6 text-zinc-500" />
                </div>

                <h3 className="mt-5 font-semibold">No recent activity yet</h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
                  Uploaded SOPs, analyses, projects, and team updates will
                  appear here.
                </p>
              </div>
            </article>

            <article className="flex min-h-[430px] flex-col rounded-3xl border border-white/10 bg-zinc-950">
              <div className="flex items-center gap-3 border-b border-white/10 p-6">
                <div className="rounded-xl bg-blue-600/15 p-3 text-blue-400">
                  <Bot className="size-5" />
                </div>

                <div>
                  <h2 className="text-xl font-bold">AI Chief of Staff</h2>
                  <p className="text-sm text-zinc-500">
                    Ask about your operations
                  </p>
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {conversation.map((item, index) => (
                  <div
                    key={`${item.role}-${index}`}
                    className={`flex ${
                      item.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                        item.role === "user"
                          ? "bg-blue-600 text-white"
                          : "border border-white/10 bg-black text-zinc-300"
                      }`}
                    >
                      {item.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 p-4">
                <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-black p-3">
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        submitMessage();
                      }
                    }}
                    rows={2}
                    placeholder="Ask your Chief of Staff..."
                    className="min-h-12 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-zinc-600"
                  />

                  <button
                    type="button"
                    onClick={submitMessage}
                    disabled={!message.trim()}
                    aria-label="Send message"
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowUp className="size-5" />
                  </button>
                </div>

                <Link
                  href="/chief"
                  className="mt-3 block text-center text-sm text-zinc-500 transition hover:text-white"
                >
                  Open full AI workspace →
                </Link>
              </div>
            </article>
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-zinc-950 p-6">
              <h2 className="text-xl font-bold">Upcoming tasks</h2>

              <div className="mt-8 text-center">
                <p className="font-semibold">No tasks yet</p>
                <p className="mt-2 text-sm text-zinc-500">
                  Deadlines and recommended actions will appear after setup.
                </p>
              </div>
            </article>

            <article className="rounded-3xl border border-white/10 bg-zinc-950 p-6">
              <h2 className="text-xl font-bold">Organization health</h2>

              <div className="mt-8 text-center">
                <p className="font-semibold">Health score not available</p>
                <p className="mt-2 text-sm text-zinc-500">
                  Upload operational documents to calculate your first score.
                </p>

                <Link
                  href="/sops"
                  className="mt-6 inline-flex rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold transition hover:bg-white/5"
                >
                  Upload your first SOP
                </Link>
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  );
}