import type { Metadata } from "next";
import { ArrowUpRight, GitBranch } from "lucide-react";
import {
  earlierWork,
  featuredProjects,
  profile,
  publicRepos,
} from "@/lib/content";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { TagList } from "@/components/common/TagList";

export const metadata: Metadata = {
  title: "Projects",
  description: `Featured cloud, SaaS, live video streaming, healthcare, and AI-native projects by ${profile.name}.`,
  openGraph: {
    title: `Projects | ${profile.name}`,
    description: `Featured projects and earlier engineering work by ${profile.name}.`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Projects
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Systems & platforms I’ve architected and led
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Filter featured platforms by architecture focus or technology, or explore
          earlier systems engineering and research work below.
        </p>
      </header>

      <section aria-label="Featured projects" className="mt-10">
        <ProjectFilter projects={featuredProjects} />
      </section>

      {/* Compact Earlier work list */}
      <section
        aria-labelledby="earlier-work-heading"
        className="mt-16 border-t border-slate-200 pt-12"
      >
        <h2
          id="earlier-work-heading"
          className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
        >
          Earlier work
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Industrial integrations, research software, and early engineering projects.
        </p>

        <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {earlierWork.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">{item.summary}</p>
              </div>
              {item.tags && item.tags.length > 0 && (
                <div className="shrink-0">
                  <TagList items={item.tags} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Public GitHub repository example */}
      {publicRepos.length > 0 && (
        <section
          aria-labelledby="open-source-heading"
          className="mt-16 border-t border-slate-200 pt-12"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="open-source-heading"
                className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
              >
                Open-source repositories
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Most client systems are in private repositories. Public companion code
                from technical writing is shared on GitHub.
              </p>
            </div>
            <a
              href="https://github.com/nadeeshaDileen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-800 hover:underline"
            >
              GitHub profile
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {publicRepos.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-700/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-slate-900 group-hover:text-emerald-800">
                        <GitBranch className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        {repo.name}
                      </span>
                      {repo.language && (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {repo.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                    <TagList items={repo.tags} />
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
