import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { assetsManifest, profile } from "@/lib/content";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Let’s talk about your platform or role
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Based in {profile.location}. Available for technical leadership roles,
              full-stack cloud architecture, and freelance engagements.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.email}
              </a>

              {assetsManifest.hasCvPdf && (
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download CV (PDF)
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Profiles
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {profile.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm transition hover:border-emerald-600/50 hover:bg-emerald-50/40"
                  >
                    <span className="font-medium text-slate-900">{link.label}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      {link.handle}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
