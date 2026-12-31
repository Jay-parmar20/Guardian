"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  deleteCaseStudy,
  getCaseStudies,
  saveCaseStudy,
  setCaseStudyActive,
  type CaseStudyRecord,
} from "@/src/api/services/caseStudyService";
import { normalizeApiError } from "@/src/utils/apiErrorHandler";
import { CaseStudyForm } from "./CaseStudyForm";

const button = "cursor-pointer rounded-xl border border-[#dbe2ec] px-4 py-2 text-sm font-medium hover:border-[#ec8a78] disabled:opacity-50";

function errorMessage(error: unknown) {
  const { status, message } = normalizeApiError(error);
  if (status === 401) return "Please sign in again.";
  if (status === 403) return "Your account does not have permission to manage case studies.";
  if (status === 404) return "The case study or API endpoint was not found. Refresh the list and check the backend.";
  if (status === 413) return "Upload too large. Choose smaller images.";
  return message;
}

export function CaseStudiesPageContent() {
  const [studies, setStudies] = useState<CaseStudyRecord[] | null>(null);
  const [editor, setEditor] = useState<CaseStudyRecord | "new" | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let mounted = true;
    getCaseStudies(true)
      .then(rows => { if (mounted) setStudies(rows); })
      .catch(err => { if (mounted) setError(errorMessage(err)); });
    return () => { mounted = false; };
  }, []);

  function openEditor(value: typeof editor) {
    setEditor(value);
    setError("");
    setNotice("");
    window.scrollTo({ top: 0 });
  }

  async function change(action: () => Promise<CaseStudyRecord | void>, deletedId?: number) {
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const saved = await action();
      setStudies(current => {
        const remaining = (current ?? []).filter(row => row.id !== (saved ? saved.id : deletedId));
        if (!saved) return remaining;
        return [...remaining, saved].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
      });
      setNotice(saved ? `${saved.name} is now ${saved.active ? "published" : "a draft"}.` : "Case study deleted.");
      if (editor) {
        setEditor(null);
        window.scrollTo({ top: 0 });
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  if (!studies) {
    return error ? (
      <div className="space-y-4">
        <p role="alert" className="text-red-700">{error}</p>
        <button className={button} onClick={() => window.location.reload()}>Retry</button>
      </div>
    ) : <p role="status">Loading case studies...</p>;
  }

  if (editor) {
    const study = editor === "new" ? null : editor;
    return (
      <CaseStudyForm study={study} busy={busy} error={error}
        nextOrder={Math.min((studies.at(-1)?.sort_order ?? 0) + 10, 999999)}
        onSave={form => change(() => saveCaseStudy(study?.id, form))}
        onCancel={() => openEditor(null)} />
    );
  }

  return (
    <section className="space-y-5 text-[#161b22]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#526178]">{studies.filter(row => row.active).length} of {studies.length} published on the homepage</p>
        <button disabled={busy} onClick={() => openEditor("new")}
          className="btn-primary-gradient cursor-pointer rounded-xl px-5 py-3 text-sm font-medium text-white">
          Add case study
        </button>
      </div>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {notice && <p role="status" className="text-sm text-emerald-800">{notice}</p>}
      <div className="divide-y divide-[#e9edf3] rounded-[24px] border border-[#e7e4df] bg-white">
        {!studies.length && <p className="p-6">No case studies yet. Add one to get started.</p>}
        {studies.map(row => (
          <article key={row.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="flex min-w-0 items-center gap-4">
              <Image src={row.image} width={108} height={72} alt="" unoptimized
                className="h-16 w-20 shrink-0 rounded-lg object-cover sm:w-24" />
              <div className="min-w-0 break-words">
                <h2 className="font-semibold text-[#0d1e46]">{row.name}</h2>
                <p className="text-sm text-[#526178]">{row.brand} / Order {row.sort_order}</p>
                <p className={row.active ? "text-xs text-emerald-700" : "text-xs text-slate-500"}>
                  {row.active ? "Published" : "Draft"}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={button} disabled={busy} onClick={() => openEditor(row)}>Edit</button>
              <button className={button} disabled={busy}
                onClick={() => change(() => setCaseStudyActive(row.id, !row.active))}>
                {row.active ? "Hide" : "Publish"}
              </button>
              <button className={button + " text-red-700"} disabled={busy} onClick={() => {
                if (window.confirm(`Permanently delete "${row.name}"? This cannot be undone.`)) {
                  void change(() => deleteCaseStudy(row.id), row.id);
                }
              }}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
