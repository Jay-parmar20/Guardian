import { axiosInstance } from "../axiosInstance";
import { buildQueryString } from "../params";
import { careerAdminHeaders } from "@/src/utils/auth";
import { parseProjectListResponse, readProject } from "@/lib/mappers/projectListApi";

type GetAllProjectsParams = {
  per_page?: number;
  page?: number;
  isCompleted?: boolean;
};

const inflight = new Map<string, Promise<unknown>>();

function requestProject(path: string) {
  const pending = inflight.get(path);
  if (pending) return pending;
  const request = axiosInstance.get<unknown>(path)
    .then(response => response.data)
    .finally(() => inflight.delete(path));
  inflight.set(path, request);
  return request;
}

export function getAllProjects(params: GetAllProjectsParams = {}) {
  const query = buildQueryString({ per_page: 10, page: 1, ...params });
  return requestProject(`/projects?${query}`);
}

export async function listProjects() {
  const load = async (page: number) =>
    parseProjectListResponse(await getAllProjects({ per_page: 100, page }));
  const { items, lastPage } = await load(1);
  for (let page = 2; page <= lastPage; page++) {
    items.push(...(await load(page)).items);
  }
  return items;
}

export async function getProjectById(id: string | number) {
  if (!/^\d+$/.test(String(id))) throw new Error("Invalid project ID.");
  const response = await requestProject(`/projects/${id}`);
  return readProject(response);
}

export async function saveProject(id: number | undefined, form: FormData) {
  // Laravel parses multipart replacements through a POST method override.
  if (id) form.set("_method", "PUT");
  const { data } = await axiosInstance.post(id ? `/projects/${id}` : "/projects", form, {
    headers: careerAdminHeaders(),
  });
  return readProject(data);
}

export async function deleteProject(id: string | number) {
  const { data } = await axiosInstance.delete(`/projects/${id}`, { headers: careerAdminHeaders() });
  return data;
}
