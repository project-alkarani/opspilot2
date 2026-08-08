"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText, Upload } from "lucide-react";

export default function UploadSopPage() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

 function handleAnalyze() {
  if (!selectedFile) {
    return;
  }

  const fileName = encodeURIComponent(selectedFile.name);
  router.push(`/analysis?file=${fileName}`);
}

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/sops"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to SOP Library
        </Link>

        <section className="mt-8 rounded-3xl border border-white/10 bg-zinc-950 p-8 md:p-12">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
            <Upload className="size-7" />
          </div>

          <h1 className="mt-8 text-4xl font-bold">Upload an SOP</h1>

          <p className="mt-4 leading-7 text-zinc-400">
            Choose a PDF, Word document, or text file. For now, the file stays
            on your computer and is not uploaded to any server.
          </p>

          <label className="mt-10 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-black/40 px-6 py-14 text-center transition hover:border-blue-500">
            <Upload className="size-9 text-zinc-400" />

            <span className="mt-4 font-semibold">
              Click to choose an SOP file
            </span>

            <span className="mt-2 text-sm text-zinc-500">
              PDF, DOC, DOCX, or TXT
            </span>

            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
              onChange={(event) =>
                setSelectedFile(event.target.files?.[0] ?? null)
              }
            />
          </label>

          {selectedFile && (
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-black p-5">
              <div className="rounded-xl bg-blue-600/15 p-3 text-blue-400">
                <FileText className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{selectedFile.name}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={!selectedFile}
            className="mt-8 w-full rounded-xl bg-blue-600 px-5 py-4 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Analyze SOP
          </button>
        </section>
      </div>
    </main>
  );
}