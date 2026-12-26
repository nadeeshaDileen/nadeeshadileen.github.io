import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import {
  assetsManifest,
  featuredProjects,
  getWritingData,
  profile,
  skillGroups,
  writingSeries,
} from "@/lib/content";
import { HeroSection } from "@/components/hero/HeroSection";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactSection } from "@/components/common/ContactSection";
import { SkillTagList } from "@/components/common/SkillTagList";

export default function HomePage() {
  const { seriesPosts, extraPosts } = getWritingData();
  const latestPosts = [...extraPosts, ...seriesPosts].slice(0, 4);

  return (
    <>
      <HeroSection
        profile={profile}
        projects={featuredProjects}
        assets={assetsManifest}
      />

      {/* About & Skills */}
      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Overview
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              End-to-end software engineering, from user interfaces to scalable cloud infrastructure.
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Languages
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {profile.languages.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Interests
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {profile.interests.join(", ")}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {group.category}
                  </h3>
                  <div className="mt-3">
                    <SkillTagList items={group.items} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        aria-labelledby="featured-projects-heading"
        className="border-y border-slate-200 bg-white py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Selected Work
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Featured projects
              </h2>
            </div>
            <Link
              href="/projects/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline"
            >
              All projects & earlier work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Writing */}
      <section
        aria-labelledby="latest-writing-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Writing
            </p>
            <h2
              id="latest-writing-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {writingSeries.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              {writingSeries.subtitle}
            </p>
          </div>
          <Link
            href="/writing/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline"
          >
            All articles on Medium
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {latestPosts.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-700/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.partNumber ? `Part ${post.partNumber}` : "Medium"}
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
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                  Read on Medium
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ContactSection />
    </>
  );
}
