"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { isAxiosError } from "axios";
import { deleteOpening, getOpenings, saveOpening, type CareerOpening } from "@/src/api/services/careerOpeningService";

const emptyJob: CareerOpening = {
  id: 0, title: "", type: "", description: "", location: "", active: true,
};

const button = "rounded-xl border border-[#dbe2ec] px-4 py-2 text-sm font-medium disabled:opacity-50";
const primary = button + " bg-[#161616] text-white";
const input = "mt-2 w-full rounded-xl border border-[#dbe2ec] px-4 py-3";

function errorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) return "Please sign out and sign in again.";
    if (error.response?.status === 403) return "Your account needs Careers admin access.";
    if (error.response?.status === 422) return error.response.data.message;
  }
  return "Unable to reach the openings service. Please try again.";
}

export function CareerOpeningsPageContent() {
  const [jobs, setJobs] = useState<CareerOpening[]>([]);
  const [draft, setDraft] = useState<CareerOpening | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getOpenings(true).then(rows => {
      if (active) setJobs(rows);
    }).catch(e => {
      if (active) setError(errorMessage(e));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  async function save(job: CareerOpening) {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const saved = await saveOpening(job);
      setJobs(rows => job.id ? rows.map(row => row.id === job.id ? saved : row) : [saved, ...rows]);
      setDraft(null);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  }

  async function remove(job: CareerOpening) {
    if (saving || !window.confirm(
      `Delete "${job.title}" in ${job.location}? The job will be removed. Existing applications and resumes will be kept.`,
    )) return;

    setSaving(true);
    setError("");
    try {
      await deleteOpening(job.id);
      setJobs(rows => rows.filter(row => row.id !== job.id));
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft) void save(draft);
  }

  return (
    <section className="space-y-5 text-[#161b22]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link className={button} href="/admin/career-applications">View applications</Link>
        <button className={primary} disabled={loading || !!draft || saving}
          onClick={() => setDraft(emptyJob)}>Add opening</button>
      </div>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {draft && (
        <form onSubmit={submit} className="rounded-[24px] border border-[#e7e4df] bg-white p-6">
          <h2 className="mb-5 text-xl font-semibold">{draft.id ? "Edit opening" : "New opening"}</h2>
          <fieldset disabled={saving} className="grid gap-5 sm:grid-cols-2">
            {(["title", "type", "location"] as const).map(field => (
              <label key={field}>
                {{ title: "Job title", type: "Job type", location: "Location" }[field]}
                <input required maxLength={field === "type" ? 40 : 100} className={input}
                  placeholder={field === "type" ? "Full-time, Remote, Hybrid..." : undefined}
                  value={draft[field]} onChange={e => setDraft({ ...draft, [field]: e.target.value })} />
              </label>
            ))}
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={draft.active}
                onChange={e => setDraft({ ...draft, active: e.target.checked })} />
              Show on Careers page
            </label>
            <label className="sm:col-span-2">Description
              <textarea required maxLength={3000} rows={4} className={input} value={draft.description}
                onChange={e => setDraft({ ...draft, description: e.target.value })} />
            </label>
            <div className="flex gap-3">
              <button className={primary}>{saving ? "Saving..." : "Save opening"}</button>
              <button type="button" className={button} onClick={() => setDraft(null)}>Cancel</button>
            </div>
          </fieldset>
        </form>
      )}
      <div className="divide-y divide-[#e9edf3] rounded-[24px] border border-[#e7e4df] bg-white">
        {loading && <p className="p-6">Loading openings...</p>}
        {!loading && !jobs.length && !error && <p className="p-6">No openings yet.</p>}
        {jobs.map(job => (
          <article key={job.id} className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <h2 className="font-semibold">{job.title} (#{job.id})</h2>
              <p className="text-sm text-[#526178]">{job.location} / {job.type} / {job.active ? "Open" : "Closed"}</p>
            </div>
            <div className="flex gap-2">
              <button disabled={saving || !!draft} className={button}
                onClick={() => setDraft(job)}>Edit</button>
              <button disabled={saving || !!draft} className={button + " text-red-700"}
                onClick={() => remove(job)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
