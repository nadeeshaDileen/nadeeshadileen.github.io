import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProjectScreenshot, type FeaturedProject } from "@/lib/content";
import { TagList } from "@/components/common/TagList";

export function ProjectCard({ project }: { project: FeaturedProject }) {
  const screenshot = getProjectScreenshot(project);

  return (
    <article className="group flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-700/50 hover:shadow-sm">
      <div>
        {screenshot && (
          <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <Image
              src={screenshot}
              alt={`${project.title} screenshot`}
              width={1200}
              height={675}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.architectureTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.organization && (
            <span className="text-xs font-medium text-slate-500">
              {[project.category, project.organization].filter(Boolean).join(" · ")}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900">
          <Link
            href={`/projects/${project.slug}/`}
            className="hover:text-emerald-800"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        <div className="mt-4">
          <TagList items={project.stack} limit={5} />
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <Link
          href={`/projects/${project.slug}/`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline"
        >
          Read case study
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
