import type { CaseStudy } from "@/data/home-case-studies";
import { resolveApiAssetUrl } from "@/lib/api/resolveAssetUrl";
import { careerAdminHeaders } from "@/src/utils/auth";
import { axiosInstance } from "../axiosInstance";

export type CaseStudyRecord = CaseStudy & {
  id: number;
  active: boolean;
  sort_order: number;
};

type ApiStudy = Omit<CaseStudyRecord, "logo"> & { logo: string | null };

function assetUrl(path: string) {
  // The initial slides use assets bundled with the marketing site.
  return path.startsWith("/images/") ? path : resolveApiAssetUrl(path) ?? "";
}

function toRecord(study: ApiStudy): CaseStudyRecord {
  return {
    ...study,
    image: assetUrl(study.image),
    logo: study.logo ? assetUrl(study.logo) : undefined,
  };
}

export async function getCaseStudies(manage = false, signal?: AbortSignal) {
  const { data } = await axiosInstance.get<{ data: ApiStudy[] }>(
    manage ? "/case-studies/manage" : "/case-studies",
    manage ? { headers: careerAdminHeaders(), signal } : { signal, timeout: 6000 },
  );
  if (!Array.isArray(data.data)) throw new Error("Invalid case studies response.");
  return data.data.map(toRecord);
}

export async function saveCaseStudy(id: number | undefined, form: FormData) {
  // Laravel handles multipart file replacements using a POST with method override.
  if (id) form.set("_method", "PUT");
  const { data } = await axiosInstance.post<{ data: ApiStudy }>(
    id ? `/case-studies/${id}` : "/case-studies",
    form,
    { headers: careerAdminHeaders() },
  );
  return toRecord(data.data);
}

export async function deleteCaseStudy(id: number) {
  await axiosInstance.delete(`/case-studies/${id}`, { headers: careerAdminHeaders() });
}

export async function setCaseStudyActive(id: number, active: boolean) {
  const { data } = await axiosInstance.patch<{ data: ApiStudy }>(
    `/case-studies/${id}/visibility`, { active }, { headers: careerAdminHeaders() },
  );
  return toRecord(data.data);
}
