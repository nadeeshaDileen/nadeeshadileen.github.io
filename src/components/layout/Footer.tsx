import Link from "next/link";
import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative border-t border-white/40 bg-white/60 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/60"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-slate-900">{profile.name}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {profile.title} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
          <Link href="/projects/" className="hover:text-blue-800">
            Projects
          </Link>
          <Link href="/experience/" className="hover:text-blue-800">
            Experience
          </Link>
          <Link href="/writing/" className="hover:text-blue-800">
            Writing
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="text-blue-800 hover:underline"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
