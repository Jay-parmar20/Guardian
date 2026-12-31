import { resolveApiAssetUrl } from "@/lib/api/resolveAssetUrl";
import { resolveProjectListingThumbnail } from "./projectListingThumbnail";

export type Project = {
  id: number;
  name: string;
  builder: string;
  area: string;
  configuration: string;
  startingPrice: number | null;
  isCompleted: boolean;
  description: string;
  cover: string | null;
  detail: string | null;
};

type Photo = { file_type?: string; file_url?: string; sequence_no?: number };
export type ApiProjectListItem = {
  id: number;
  name: string;
  builder?: string | null;
  area?: string | null;
  configuration?: string;
  starting_price?: string | number | null;
  isCompleted?: boolean | number;
  description?: string | null;
  cover?: string | null;
  detail?: string | null;
  // Existing deployments can still return the older, nested project format.
  type?: string | null;
  files?: Photo[];
  uploaded_files?: Photo[];
  configurations?: { bhk_type?: string; price_min?: string | number; location?: string }[];
  locations?: { place_name?: string; city?: string; state?: string }[];
};

function clean(value?: string | null) {
  return value?.trim() === "—" ? "" : value?.trim() ?? "";
}

export function mapProject(item: ApiProjectListItem): Project {
  const configs = item.configurations ?? [];
  const prices = configs.map(row => Number(row.price_min)).filter(price => price > 0);
  const price = Number(item.starting_price ?? (prices.length ? Math.min(...prices) : null));
  const files = [...(item.files ?? []), ...(item.uploaded_files ?? [])]
    .filter(file => /^(HERO|COVER|BANNER|SEQUENCE)$/i.test(file.file_type ?? ""))
    .sort((a, b) => (a.sequence_no ?? 0) - (b.sequence_no ?? 0));
  const cover = resolveApiAssetUrl(item.cover) ?? resolveProjectListingThumbnail(files);
  const detail = resolveApiAssetUrl(item.detail)
    ?? files.map(file => resolveApiAssetUrl(file.file_url)).find(url => url && url !== cover)
    ?? null;
  return {
    id: item.id,
    name: item.name,
    builder: clean(item.builder ?? item.type),
    configuration: clean(item.configuration ?? [...new Set(configs.map(row => clean(row.bhk_type)).filter(Boolean))].join(", ")),
    area: clean(item.area),
    startingPrice: Number.isFinite(price) && price > 0 ? price : null,
    isCompleted: item.isCompleted === true || item.isCompleted === 1,
    description: clean(item.description),
    cover,
    detail,
  };
}

export function projectFacts(project: Project) {
  const area = project.area.replaceAll(",", "");
  return [
    { label: "Area", value: Number(area) > 0 ? Number(area).toLocaleString("en-IN") + " sq. ft." : project.area },
    { label: "Configuration", value: project.configuration },
    { label: "Starting Price", value: project.startingPrice ? "₹" + project.startingPrice.toLocaleString("en-IN") : "" },
  ];
}

export function readProject(response: unknown) {
  const { data } = response as { data?: ApiProjectListItem };
  if (!data?.id) throw new Error("Project not found.");
  return mapProject(data);
}

export function parseProjectListResponse(response: unknown) {
  const { data } = response as {
    data: ApiProjectListItem[] | { data: ApiProjectListItem[]; last_page: number };
  };
  const rows = Array.isArray(data) ? data : data?.data;
  if (!Array.isArray(rows)) throw new Error("Invalid projects response.");
  return {
    items: rows.map(mapProject),
    lastPage: Array.isArray(data) ? 1 : data.last_page ?? 1,
  };
}
