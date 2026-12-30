import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import type { AssetsManifest, Profile } from "@/lib/content";

interface HeroSectionProps {
  profile: Profile;
  assets: AssetsManifest;
}

export function HeroSection({ profile, assets }: HeroSectionProps) {
  return (
    <section
      aria-label="Introduction"
      className="relative border-b border-slate-200 bg-[#f8faf9]"
    >
      <div className="relative h-[74svh] min-h-[460px] w-full overflow-hidden sm:h-[82svh]">
        <div className="absolute inset-0">
          <Image
            src="/hero-banner.png"
            alt="Architect at desk overlooking Anuradhapura at sunrise"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
        </div>

        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-4 py-6 sm:px-6 sm:py-10">
          <div className="pointer-events-auto max-w-xl rounded-2xl border border-white/50 bg-white/30 p-5 shadow-sm backdrop-blur-md sm:p-7">
            <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {profile.hometown}, {profile.location}
              </span>
              <span>{profile.title}</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {profile.name}
            </h1>

            <p className="mt-2.5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {profile.headline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/projects/"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                View projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Contact
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {assets.hasCvPdf && (
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline"
                >
                  Download CV
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
