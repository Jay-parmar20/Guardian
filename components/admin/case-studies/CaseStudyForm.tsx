import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import type { CaseStudyRecord } from "@/src/api/services/caseStudyService";

const input = "mt-1.5 w-full rounded-xl border border-[#dbe2ec] px-4 py-3 text-sm font-normal focus:border-[#e88973] focus:outline-none";
const hint = "mt-1 block text-xs font-normal text-[#64748b]";

function StudyImage({ field, current }: { field: "image" | "logo"; current?: string }) {
  const [preview, setPreview] = useState("");
  const [remove, setRemove] = useState(false);
  const src = preview || current;
  const isLogo = field === "logo";

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <div className="min-w-0">
      <label>
        {isLogo ? "Brand logo (optional)" : "Project image"}
        <span className={hint}>JPG, PNG or WebP up to 2 MB{current ? ". Leave blank to keep the current file." : "."}</span>
        <input
          type="file"
          name={field}
          accept="image/jpeg,image/png,image/webp"
          required={!isLogo && !current}
          disabled={remove}
          className={input + " file:mr-3 file:cursor-pointer file:font-medium disabled:opacity-50"}
          onChange={(event) => {
            const file = event.target.files?.[0];
            const tooLarge = file && file.size > 2 * 1024 * 1024;
            event.target.setCustomValidity(tooLarge ? "Choose a file up to 2 MB." : "");
            setPreview(file && !tooLarge ? URL.createObjectURL(file) : "");
          }}
        />
      </label>
      {src && !remove && (
        <Image src={src} alt={isLogo ? "Logo preview" : "Project preview"} width={192} height={88}
          unoptimized className="mt-3 h-20 w-auto max-w-full rounded-lg bg-slate-100 object-contain" />
      )}
      {isLogo && current && !preview && (
        <label className="mt-2 flex items-center gap-2 text-sm">
          <input name="remove_logo" type="checkbox" value="1" checked={remove}
            onChange={(event) => setRemove(event.target.checked)} />
          Remove logo and display the brand name
        </label>
      )}
    </div>
  );
}

type Props = {
  study: CaseStudyRecord | null;
  nextOrder: number;
  busy: boolean;
  error: string;
  onSave: (form: FormData) => void;
  onCancel: () => void;
};

export function CaseStudyForm({ study, nextOrder, busy, error, onSave, onCancel }: Props) {
  const [validation, setValidation] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    form.set("active", form.has("active") ? "1" : "0");
    for (const field of ["image", "logo"]) {
      const file = form.get(field);
      if (file instanceof File && !file.size) form.delete(field);
    }

    for (const [field, limit, length] of [["solutions", 5, 160], ["results", 4, 50]] as const) {
      const lines = String(form.get(field) ?? "").split("\n").map(line => line.trim()).filter(Boolean);
      if (!lines.length || lines.length > limit || lines.some(line => line.length > length)
          || new Set(lines).size !== lines.length) {
        setValidation(`Enter 1 to ${limit} different ${field}, up to ${length} characters per line.`);
        return;
      }
      form.delete(field);
      for (const line of lines) form.append(field + "[]", line);
    }
    setValidation("");
    onSave(form);
  }

  return (
    <form onSubmit={submit} className="rounded-[24px] border border-[#e7e4df] bg-white p-5 sm:p-7">
      <h2 className="mb-5 text-xl font-semibold text-[#0d1e46]">{study ? "Edit case study" : "New case study"}</h2>
      <fieldset disabled={busy} className="grid min-w-0 gap-5 font-medium sm:grid-cols-2">
        <label>Project name and location
          <input name="name" className={input} required maxLength={100} defaultValue={study?.name}
            placeholder="Aaradhya High Park, Dahisar" />
        </label>
        <label>Brand name
          <input name="brand" className={input} required maxLength={80} defaultValue={study?.brand}
            placeholder="Developer or company" />
        </label>
        <StudyImage field="image" current={study?.image} />
        <StudyImage field="logo" current={study?.logo} />
        <label className="sm:col-span-2">Objective
          <textarea name="objective" required maxLength={250} rows={2} className={input}
            defaultValue={study?.objective} placeholder="What was the project goal?" />
        </label>
        <label>Solution
          <span className={hint}>One bullet per line, up to 5 lines of 160 characters each.</span>
          <textarea name="solutions" required rows={5} className={input} defaultValue={study?.solutions.join("\n")}
            placeholder={"Organised a launch event.\nReached buyers through channel partners."} />
        </label>
        <label>Results
          <span className={hint}>One box per line, up to 4 lines of 50 characters each.</span>
          <textarea name="results" required rows={5} className={input} defaultValue={study?.results.join("\n")}
            placeholder={"7,700 Walk-ins\n961 Bookings\nINR 798 Cr. Revenue"} />
        </label>
        <label>Display order
          <input name="sort_order" type="number" required min={0} max={999999} className={input}
            defaultValue={study?.sort_order ?? nextOrder} />
          <span className={hint}>Lower numbers appear first.</span>
        </label>
        <label className="flex items-center gap-2">
          <input name="active" type="checkbox" defaultChecked={study?.active ?? false} />
          Publish on homepage
        </label>
        {(validation || error) && <p role="alert" className="text-red-700 sm:col-span-2">{validation || error}</p>}
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button className="btn-primary-gradient rounded-xl px-5 py-3 text-sm text-white disabled:opacity-50">
            {busy ? "Saving..." : "Save case study"}
          </button>
          <button type="button" className="rounded-xl border border-[#dbe2ec] px-5 py-3 text-sm" onClick={onCancel}>Cancel</button>
        </div>
      </fieldset>
    </form>
  );
}
