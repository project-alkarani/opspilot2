import Link from "next/link";
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold">OpsPilot</h1>

        <p className="mt-4 text-xl text-slate-400">
          Your AI Chief of Staff for Professional Associations
        </p>

        <Link
  href="/dashboard"
  className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
>
  Get Started
</Link>
      </div>
    </main>
  );
}
