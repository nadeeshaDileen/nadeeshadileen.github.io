import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, GitBranch } from "lucide-react";
import { getWritingData, profile, publicRepos, writingSeries } from "@/lib/content";
import { TagList } from "@/components/common/TagList";

export const metadata: Metadata = {
  title: "Writing",
  description: `Technical articles by ${profile.name} on Medium, including the "${writingSeries.title}" series.`,
  openGraph: {
    title: `Writing | ${profile.name}`,
    description: `${writingSeries.title} — Medium articles by ${profile.name}.`,
  },
};

export default function WritingPage() {
  const { seriesPosts, extraPosts } = getWritingData();
  const companionRepo = publicRepos.find((r) => r.name === "airport-ride-ai");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
          Writing
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {writingSeries.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {writingSeries.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={writingSeries.mediumProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Read on Medium
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {companionRepo && (
            <a
              href={companionRepo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <GitBranch className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Companion repo: {companionRepo.name}
            </a>
          )}
        </div>
      </header>

      <section aria-label="Series articles" className="mt-10">
        <ol className="space-y-4">
          {seriesPosts.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-700/50 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.partNumber ? `Part ${post.partNumber}` : "Article"}
                  </span>
                  {post.publishedAt && (
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  )}
                </div>

                <div className="mt-2 flex items-start justify-between gap-3">
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 sm:text-lg">
                    {post.title}
                  </h2>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700"
                    aria-hidden="true"
                  />
                </div>

                {post.excerpt && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                )}

                {post.categories && post.categories.length > 0 && (
                  <div className="mt-4">
                    <TagList items={post.categories} />
                  </div>
                )}
              </a>
            </li>
          ))}
        </ol>
      </section>

      {extraPosts.length > 0 && (
        <section
          aria-labelledby="more-posts-heading"
          className="mt-14 border-t border-slate-200 pt-10"
        >
          <h2
            id="more-posts-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            More articles on Medium
          </h2>
          <ul className="mt-5 space-y-4">
            {extraPosts.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-700/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800">
                      {post.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700"
                      aria-hidden="true"
                    />
                  </div>
                  {post.excerpt && (
                    <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
