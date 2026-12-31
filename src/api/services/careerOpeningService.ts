import { axiosInstance } from "../axiosInstance";
import { careerAdminHeaders } from "@/src/utils/auth";

export type CareerOpening = {
  id: number;
  title: string;
  type: string;
  location: string;
  description: string;
  active: boolean;
};

export function roleLabel(job: CareerOpening) {
  return `${job.title} - ${job.location} (#${job.id})`;
}

export async function getOpenings(manage = false) {
  const response = await axiosInstance.get<{data: CareerOpening[]}>(
    manage ? "/career-openings/manage" : "/career-openings",
    manage ? { headers: careerAdminHeaders() } : {},
  );
  if (!Array.isArray(response.data.data)) throw new Error("Invalid openings response");
  return response.data.data;
}

export async function saveOpening(job: CareerOpening) {
  const { id, ...fields } = job;
  const response = await axiosInstance.request<{data: CareerOpening}>({
    method: id ? "put" : "post",
    url: id ? `/career-openings/${id}` : "/career-openings",
    headers: careerAdminHeaders(),
    data: fields,
  });
  return response.data.data;
}

export async function deleteOpening(id: number) {
  await axiosInstance.delete(`/career-openings/${id}`, { headers: careerAdminHeaders() });
}
