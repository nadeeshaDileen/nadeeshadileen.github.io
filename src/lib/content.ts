import { profile, type Profile } from "@content/profile";
import { skillGroups } from "@content/skills";
import {
  workExperience,
  lecturingExperience,
  education,
  certifications,
} from "@content/experience";
import {
  ARCHITECTURE_TAGS,
  featuredProjects,
  earlierWork,
  type FeaturedProject,
  type ArchitectureTag,
} from "@content/projects";
import { writingSeries, fallbackPosts, type WritingPost } from "@content/writing";
import { publicRepos } from "@content/repos";
import assetsManifestRaw from "@/lib/generated/assets-manifest.json";
import mediumPostsRaw from "@/lib/generated/medium-posts.json";

export interface AssetsManifest {
  hasCvPdf: boolean;
  hasPhoto: boolean;
  hasPhotoCutout: boolean;
  hasHeroFallback: boolean;
  projectScreenshots: string[];
}

export interface MediumGeneratedData {
  fetchedLive: boolean;
  generatedAt: string;
  seriesPosts: WritingPost[];
  extraPosts: WritingPost[];
}

export const assetsManifest: AssetsManifest = assetsManifestRaw as AssetsManifest;

const mediumGenerated = mediumPostsRaw as MediumGeneratedData;

export function getWritingData(): {
  seriesPosts: WritingPost[];
  extraPosts: WritingPost[];
  fetchedLive: boolean;
} {
  const seriesPosts =
    mediumGenerated?.seriesPosts && mediumGenerated.seriesPosts.length > 0
      ? mediumGenerated.seriesPosts
      : fallbackPosts;

  return {
    seriesPosts,
    extraPosts: mediumGenerated?.extraPosts ?? [],
    fetchedLive: Boolean(mediumGenerated?.fetchedLive),
  };
}

export function getProjectScreenshot(project: FeaturedProject): string | undefined {
  const available = new Set(assetsManifest.projectScreenshots);
  if (project.screenshot && available.has(project.screenshot)) {
    return project.screenshot;
  }
  const exts = [".png", ".jpg", ".jpeg", ".webp", ".avif"];
  for (const ext of exts) {
    const candidate = `/projects/${project.slug}${ext}`;
    if (available.has(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

export {
  profile,
  skillGroups,
  workExperience,
  lecturingExperience,
  education,
  certifications,
  ARCHITECTURE_TAGS,
  featuredProjects,
  earlierWork,
  writingSeries,
  publicRepos,
};

export type { FeaturedProject, ArchitectureTag, WritingPost, Profile };
