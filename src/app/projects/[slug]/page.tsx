import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  featuredProjects,
  getProjectScreenshot,
  profile,
} from "@/lib/content";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { TagList } from "@/components/common/TagList";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${profile.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const screenshot = getProjectScreenshot(project);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/projects/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-800"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to all projects
      </Link>

      <header className="mt-6 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          {project.architectureTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
            >
              {tag}
            </span>
          ))}
          {project.organization && (
            <span className="text-xs font-medium text-slate-500">
              · {project.organization}
            </span>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
          {project.summary}
        </p>
        {(project.status || (project.links && project.links.length > 0)) && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.status && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                {project.status}
              </span>
            )}
            {project.links?.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  index === 0
                    ? "inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                    : "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                }
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </header>

      {screenshot && (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src={screenshot}
            alt={`${project.title} screenshot`}
            width={1600}
            height={900}
            className="w-full object-cover"
          />
        </figure>
      )}

      <div className="mt-10 space-y-10">
        {project.problem && (
          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Problem
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
              {project.problem}
            </p>
          </section>
        )}

        {project.role && (
          <section aria-labelledby="role-heading">
            <h2
              id="role-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              My role
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
              {project.role}
            </p>
          </section>
        )}

        {project.whatIBuilt.length > 0 && (
          <section aria-labelledby="built-heading">
            <h2
              id="built-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              What I built
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
              {project.whatIBuilt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section aria-labelledby="gallery-heading">
            <h2
              id="gallery-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Product screens
            </h2>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              {project.gallery.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <a
                    href={shot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size screenshot: ${shot.caption}`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="border-t border-slate-200 px-4 py-2.5 text-xs leading-relaxed text-slate-600">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {project.architectureDiagrams && project.architectureDiagrams.length > 0 && (
          <section aria-labelledby="architecture-heading">
            <h2
              id="architecture-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Architecture
            </h2>
            <div className="mt-3 space-y-8">
              {project.architectureDiagrams.map((diagram) => (
                <div key={diagram.svg}>
                  <h3 className="text-sm font-semibold text-slate-700">{diagram.title}</h3>
                  <figure className="mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <a
                      href={diagram.png}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-x-auto"
                      aria-label={`Open the full-size ${diagram.title} diagram in a new tab`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={diagram.svg}
                        alt={diagram.alt}
                        width={diagram.width}
                        height={diagram.height}
                        className="h-auto w-full min-w-[720px]"
                      />
                    </a>
                    <figcaption className="border-t border-slate-200 px-4 py-2.5 text-xs text-slate-600">
                      Select the diagram to open it full size. On small screens, scroll sideways.
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </section>
        )}
        {!project.architectureDiagrams && project.architecture && project.architecture.nodes.length > 0 && (
          <section aria-labelledby="architecture-heading">
            <h2
              id="architecture-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Architecture diagram
            </h2>
            <div className="mt-3">
              <ArchitectureDiagram
                architecture={project.architecture}
                projectTitle={project.title}
              />
            </div>
          </section>
        )}

        {project.keyDecisions && project.keyDecisions.length > 0 && (
          <section aria-labelledby="decisions-heading">
            <h2
              id="decisions-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Key decisions
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
              {project.keyDecisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>
        )}

        {project.stack.length > 0 && (
          <section aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Stack
            </h2>
            <div className="mt-3">
              <TagList items={project.stack} />
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
