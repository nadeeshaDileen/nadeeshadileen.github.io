import type { Metadata } from "next";
import Image from "next/image";
import { Award, Briefcase, FileDown, GraduationCap, Presentation } from "lucide-react";
import {
  assetsManifest,
  certifications,
  education,
  lecturingExperience,
  profile,
  workExperience,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description: `8+ years of software engineering, technical leadership, lecturing, education, and certifications for ${profile.name}.`,
  openGraph: {
    title: `Experience | ${profile.name}`,
    description: `Career timeline, lecturing, education, and certifications for ${profile.name}.`,
  },
};

function OrgLogo({ name, logo }: { name: string; logo?: string }) {
  return (
    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
      {logo ? (
        <Image src={logo} alt="" fill sizes="44px" className="object-contain p-1" />
      ) : (
        <span className="text-sm font-bold text-slate-500" aria-hidden="true">
          {name.charAt(0)}
        </span>
      )}
    </span>
  );
}

function OrgName({ name, url }: { name: string; url?: string }) {
  if (!url) return <>{name}</>;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-emerald-800 hover:underline"
    >
      {name}
    </a>
  );
}

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Experience
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Career timeline & credentials
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {profile.title} with 8+ years across SaaS platforms, live video streaming,
            enterprise ERP, and industrial automation.
          </p>
        </div>

        {assetsManifest.hasCvPdf && (
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        )}
      </header>

      {/* Work Timeline */}
      <section aria-labelledby="timeline-heading" className="mt-12">
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2
            id="timeline-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Timeline
          </h2>
        </div>

        <ol className="mt-6 space-y-6 border-l-2 border-slate-200 pl-6">
          {workExperience.map((item) => (
            <li
              key={`${item.role}-${item.organization}-${item.period}`}
              className="relative rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <span
                className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-white bg-emerald-700"
                aria-hidden="true"
              />
              <div className="flex items-start gap-3">
                <OrgLogo name={item.organization} logo={item.logo} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-bold text-slate-900">{item.role}</h3>
                    <span className="text-xs font-semibold text-emerald-800">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">
                    <OrgName name={item.organization} url={item.url} />
                    {item.location ? `, ${item.location}` : ""}
                  </p>
                </div>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Lecturing */}
      <section aria-labelledby="lecturing-heading" className="mt-14">
        <div className="flex items-center gap-2">
          <Presentation className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2
            id="lecturing-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Lecturing
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          {lecturingExperience.map((item) => (
            <div
              key={`${item.role}-${item.organization}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <OrgLogo name={item.organization} logo={item.logo} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-bold text-slate-900">{item.role}</h3>
                    <span className="text-xs font-semibold text-emerald-800">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">
                    <OrgName name={item.organization} url={item.url} />
                  </p>
                </div>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section aria-labelledby="education-heading" className="mt-14">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2
            id="education-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Education
          </h2>
        </div>

        <ul className="mt-5 space-y-3">
          {education.map((item) => (
            <li
              key={item.qualification}
              className="flex flex-col justify-between gap-1 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <OrgLogo name={item.institution} logo={item.logo} />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {item.qualification}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    <OrgName name={item.institution} url={item.url} />
                  </p>
                </div>
              </div>
              {item.date && (
                <span className="shrink-0 text-xs font-semibold text-emerald-800">
                  {item.date}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Certifications */}
      <section aria-labelledby="certifications-heading" className="mt-14">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2
            id="certifications-heading"
            className="text-xl font-bold tracking-tight text-slate-900"
          >
            Certifications & training
          </h2>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li
              key={cert.title}
              className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
            >
              <h3 className="text-sm font-semibold text-slate-900">{cert.title}</h3>
              {cert.provider && (
                <p className="mt-1 text-xs text-slate-600">{cert.provider}</p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
