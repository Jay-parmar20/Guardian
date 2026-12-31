import { careerAdminHeaders } from "@/src/utils/auth";
import { isAxiosError } from "axios";
import { normalizeApiError } from "@/src/utils/apiErrorHandler";
import { axiosInstance } from "../axiosInstance";
import { buildQueryString } from "../params";

export type CareerApplicationPayload = {
  career_opening_id: number;
  first_name: string;
  last_name: string | null;
  email: string;
  phone_no: string;
  applying_for: string | null;
  resume: File | null;
  message: string | null;
};

export type GetCareerApplicationsParams = {
  per_page?: number;
  page?: number;
};

export type CareerApplicationRecord = {
  id: number;
  first_name: string;
  last_name: string | null;
  email: string;
  phone_no: string;
  applying_for: string | null;
  message: string | null;
  cv_file_url: string | null;
  created_at: string;
  updated_at: string;
};

export type CareerApplicationCreateResponse = {
  success: boolean;
  message: string;
  data: CareerApplicationRecord;
};

export function createCareerApplication(payload: CareerApplicationPayload) {
  const body = new FormData();
  for (const [key, value] of Object.entries(payload)) {
    if (value != null) body.append(key, value instanceof File ? value : String(value));
  }
  return axiosInstance.post<CareerApplicationCreateResponse>("/career-applications", body)
    .then((r) => r.data);
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload,
): Promise<CareerApplicationCreateResponse> {
  try {
    const result = await createCareerApplication(payload);

    if (!result?.success) {
      throw new Error(result?.message || "Failed to submit application.");
    }

    return result;
  } catch (error) {
    if (error instanceof Error && !isAxiosError(error)) {
      throw error;
    }
    const { message } = normalizeApiError(error);
    throw new Error(message);
  }
}

export function getAllCareerApplications(
  params: GetCareerApplicationsParams = {},
) {
  const query = buildQueryString({
    per_page: params.per_page ?? 10,
    page: params.page ?? 1,
  });

  return axiosInstance
    .get<unknown>(`/career-applications?${query}`, { headers: careerAdminHeaders() })
    .then((r) => r.data);
}

export async function downloadResume(id: number) {
  const response = await axiosInstance.get<Blob>(`/career-applications/${id}/resume`, {
    headers: careerAdminHeaders(), responseType: "blob",
  });
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  const ext = response.headers["content-disposition"]?.match(/\.(docx|doc|pdf)\b/i)?.[1] ?? "pdf";
  link.download = `resume-${id}.${ext}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
