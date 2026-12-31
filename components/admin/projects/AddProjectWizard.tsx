"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getProjectById, saveProject } from "@/src/api/services/projectService";
import { normalizeApiError } from "@/src/utils/apiErrorHandler";
import { showSuccess } from "@/src/utils/toast";
import type { Project } from "@/lib/mappers/projectListApi";

const field = "mt-2 w-full min-w-0 rounded-xl border border-[#dbe2ec] bg-white px-4 py-3 text-[0.94rem] font-normal text-[#33425e] outline-none focus:border-[#f09684]";
const button = "inline-flex min-h-12 items-center justify-center rounded-[14px] px-6 text-sm font-semibold disabled:opacity-60";
const back = "/admin/projects";

function PhotoInput({ slot, current }: { slot: "cover" | "detail"; current?: string | null }) {
  const [preview, setPreview] = useState("");
  const [failed, setFailed] = useState<string | null>(null);
  const src = preview || current;
  const label = slot === "cover" ? "Image 1 (card and detail page)" : "Image 2 (detail page)";

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <label className="block min-w-0">
      {label}
      <span className="relative mt-2 flex aspect-[464/281] max-h-56 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#dbe2ec] bg-[#f6f8fc] p-4 text-center font-normal text-[#526178]">
        {src && failed !== src ? (
          <Image src={src} alt={label} fill unoptimized onError={() => setFailed(src)} className="object-contain" />
        ) : src ? "Preview unavailable. Choose a replacement or keep the saved image." : "Choose a JPG, PNG or WebP up to 2 MB"}
      </span>
      <input type="file" name={slot} accept="image/jpeg,image/png,image/webp" required={!current}
        className={field + " cursor-pointer file:mr-3 file:cursor-pointer file:font-medium"}
        onChange={event => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          const tooLarge = file && file.size > 2 * 1024 * 1024;
          input.setCustomValidity(tooLarge ? "Choose an image up to 2 MB." : "");
          if (tooLarge) input.reportValidity();
          setPreview(file && !tooLarge ? URL.createObjectURL(file) : "");
        }} />
      {current && <span className="mt-1 block text-xs font-normal text-[#526178]">Leave blank to keep the saved image.</span>}
    </label>
  );
}

function ProjectForm({ projectId }: { projectId: string | null }) {
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (projectId === null) return;
    let mounted = true;
    getProjectById(projectId)
      .then(row => { if (mounted) setProject(row); })
      .catch(reason => { if (mounted) setError(normalizeApiError(reason).message); });
    return () => { mounted = false; };
  }, [projectId]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const form = new FormData(event.currentTarget);
    for (const key of ["cover", "detail"]) {
      const file = form.get(key);
      if (file instanceof File && file.size === 0) form.delete(key);
    }

    setError("");
    setSaving(true);
    try {
      await saveProject(project?.id, form);
      showSuccess(project ? "Project updated." : "Project created.");
      router.push(back);
    } catch (reason) {
      const { status, message } = normalizeApiError(reason);
      setError(status === 413 ? "Choose two images up to 2 MB each." : message);
      setSaving(false);
    }
  }

  if (projectId !== null && !project) {
    return error ? (
      <div><p role="alert" className="mb-4 text-red-700">{error}</p><Link href={back}>Back to projects</Link></div>
    ) : <p role="status">Loading project...</p>;
  }

  return (
    <form onSubmit={submit} className="rounded-[24px] border border-[#e5ebf3] bg-white p-5 shadow-[0_12px_28px_rgba(13,30,70,0.08)] sm:p-7">
      <h2 className="qs-reg mb-6 text-3xl text-[#0d1e46]">{project ? "Edit Project" : "Project Details"}</h2>
      <fieldset disabled={saving} className="grid min-w-0 gap-5 text-sm font-semibold text-[#33425e] sm:grid-cols-2">
        <label>Project Name
          <input className={field} name="name" defaultValue={project?.name} required maxLength={255} />
        </label>
        <label>Builder Name
          <input className={field} name="builder" defaultValue={project?.builder} required maxLength={255} />
        </label>
        <label>Area (sq. ft.)
          <input className={field} name="area" defaultValue={project?.area} required maxLength={255} placeholder="e.g. 850 or 850-1,200 sq. ft." />
        </label>
        <label>Configuration
          <input className={field} name="configuration" defaultValue={project?.configuration} required maxLength={255} placeholder="e.g. 2 & 3 BHK" />
        </label>
        <label>Starting Price (INR)
          <input className={field} type="number" min="0.01" max="9999999999999.99" step="0.01" name="starting_price"
            defaultValue={project?.startingPrice ?? ""} required placeholder="e.g. 12500000" />
        </label>
        <label>Project Stage
          <select className={field} name="isCompleted" defaultValue={project?.isCompleted ? "1" : "0"}>
            <option value="0">Ongoing</option>
            <option value="1">Completed</option>
          </select>
        </label>
        <PhotoInput slot="cover" current={project?.cover} />
        <PhotoInput slot="detail" current={project?.detail} />
        <label className="sm:col-span-2">Description
          <textarea className={field} name="description" defaultValue={project?.description} required rows={5} maxLength={10000} />
        </label>
        {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
        <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
          <button type="button" onClick={() => router.push(back)} className={button + " border border-[#dbe2ec]"}>Cancel</button>
          <button type="submit" className={button + " btn-primary-gradient text-white"}>
            {saving ? "Saving..." : project ? "Update Project" : "Create Project"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}

export function AddProjectWizard() {
  const id = useSearchParams().get("id");
  return <ProjectForm key={id} projectId={id} />;
}
