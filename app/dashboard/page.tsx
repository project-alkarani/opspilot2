import Link from "next/link";
import {
  Bell,
  BookOpen,
  Bot,
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Library,
  Search,
  Settings,
  Sparkles,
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
    href: "/ai",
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

const metrics = [
  {
    title: "Active Projects",
    icon: FolderKanban,
  },
  {
    title: "SOPs",
    icon: BookOpen,
  },
  {
    title: "Vendors",
    icon: Building2,
  },
  {
    title: "Volunteers",
    icon: Users,
  },
];

const activities: {
  title: string;
  person: string;
  time: string;
  type: string;
}[] = [];

const insights: {
  title: string;
  description: string;
  priority: string;
}[] = [];

export default function DashboardPage() {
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
          <div className="flex size-11 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
            AR
          </div>

          <div>
            <p className="text-sm font-semibold">Alka Rani</p>
            <p className="text-xs text-zinc-500">Administrator</p>
          </div>
        </div>
      </aside>

      <main className="lg:ml-72">
        <header className="flex h-20 items-center justify-between border-b border-white/10 px-6 lg:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Overview
            </p>
            <h1 className="mt-1 text-2xl font-bold">Welcome back, Alka</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 md:flex">
              <Search className="size-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search..."
                className="w-56 bg-transparent text-sm outline-none placeholder:text-zinc-500"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="rounded-xl p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
            >
              <Bell className="size-5" />
            </button>

            <div className="flex size-11 items-center justify-center rounded-full bg-white font-bold text-black">
              AR
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-8">
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <article
                  key={metric.title}
                  className="rounded-2xl border border-white/10 bg-zinc-900 p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-zinc-400">{metric.title}</p>
                      <p className="mt-3 text-sm text-zinc-500">
                        No data yet
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                      <Icon className="size-5" />
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <article className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
              <div className="border-b border-white/10 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">Recent Activity</h2>
                    <p className="mt-1 text-sm text-zinc-500">
                      Latest updates across your organization
                    </p>
                  </div>

                  <button
                    type="button"
                    className="text-sm font-medium text-zinc-300 hover:text-white"
                  >
                    View all →
                  </button>
                </div>
              </div>

              <div>
                {activities.length === 0 ? (
                  <p className="p-6 text-sm text-zinc-500">
                    No recent activity yet.
                  </p>
                ) : (
                  activities.map((activity) => (
                    <div
                      key={activity.title}
                      className="flex items-center justify-between border-b border-white/10 p-6 last:border-b-0"
                    >
                      <div>
                        <h3 className="font-semibold">{activity.title}</h3>
                        <p className="mt-1 text-sm text-zinc-500">
                          {activity.person} · {activity.time}
                        </p>
                      </div>

                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                        {activity.type}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </article>

            <article className="rounded-2xl border border-white/10 bg-zinc-950">
              <div className="flex items-center gap-3 border-b border-white/10 p-6">
                <div className="rounded-xl bg-white/10 p-3">
                  <Sparkles className="size-5" />
                </div>

                <div>
                  <h2 className="text-xl font-bold">AI Insights</h2>
                  <p className="text-sm text-zinc-500">
                    Powered by your Chief of Staff
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-5">
                {insights.length === 0 ? (
                  <p className="text-sm text-zinc-500">
                    No insights yet. Add projects, SOPs, or vendors to get
                    started.
                  </p>
                ) : (
                  insights.map((insight) => (
                    <div
                      key={insight.title}
                      className="rounded-xl border border-white/10 bg-zinc-900 p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-semibold">{insight.title}</h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            insight.priority === "High"
                              ? "bg-red-500/15 text-red-400"
                              : "bg-amber-500/15 text-amber-400"
                          }`}
                        >
                          {insight.priority}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-zinc-400">
                        {insight.description}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  );
}