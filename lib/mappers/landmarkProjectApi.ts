import type { LandmarkProject } from "@/data/audience-marketing-types";
import { LOCAL_IMAGES } from "@/lib/local-images";
import type { Project } from "@/lib/mappers/projectListApi";
import { projectFacts } from "@/lib/mappers/projectListApi";

const LANDMARK_FALLBACK_IMAGES = [
  LOCAL_IMAGES.img1,
  LOCAL_IMAGES.img2,
  LOCAL_IMAGES.img3,
  LOCAL_IMAGES.img4,
] as const;

function formatBrand(type: string | null | undefined, name: string): string {
  const builder = type?.trim();
  if (builder) {
    return builder.toUpperCase();
  }
  const first = name.trim().split(/\s+/)[0];
  return first?.toUpperCase() || "PROJECT";
}

function formatProjectLine(
  type: string | null | undefined,
  isBuyer: boolean,
): string {
  if (isBuyer) {
    return "Handpicked for You";
  }
  const builder = type?.trim();
  if (builder) {
    return `${builder.toUpperCase()}'S`;
  }
  return "FEATURED PROJECT";
}

export function mapApiProjectToLandmarkProject(
  item: Project,
  index: number,
  isBuyer: boolean,
): LandmarkProject {
  const name = item.name?.trim() || "—";
  const type = item.builder.trim() || null;
  const thumb = item.cover;
  const fallback =
    LANDMARK_FALLBACK_IMAGES[index % LANDMARK_FALLBACK_IMAGES.length]!;

  return {
    id: String(item.id),
    brand: formatBrand(type, name),
    projectLine: formatProjectLine(type, isBuyer),
    projectName: name.toUpperCase(),
    location: projectFacts(item)[0].value,
    bhkRange: item.configuration,
    imageSrc: thumb ?? fallback,
  };
}

export function splitLandmarkProjectsFromApi(
  items: Project[],
  isBuyer: boolean,
): { ongoing: LandmarkProject[]; completed: LandmarkProject[] } {
  const ongoing: LandmarkProject[] = [];
  const completed: LandmarkProject[] = [];
  let ongoingIdx = 0;
  let completedIdx = 0;

  for (const item of items) {
    if (item.isCompleted) {
      completed.push(
        mapApiProjectToLandmarkProject(item, completedIdx++, isBuyer),
      );
    } else {
      ongoing.push(
        mapApiProjectToLandmarkProject(item, ongoingIdx++, isBuyer),
      );
    }
  }

  return { ongoing, completed };
}
