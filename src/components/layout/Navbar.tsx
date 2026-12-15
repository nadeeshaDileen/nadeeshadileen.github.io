"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/lib/content";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects/" },
  { label: "Experience", href: "/experience/" },
  { label: "Writing", href: "/writing/" },
];

export function Navbar({ hasCvPdf }: { hasCvPdf: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/60 shadow-sm backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blue-950/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/60"
      />
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900"
        >
          <span className="relative flex h-7 w-7 overflow-hidden rounded-lg">
            <Image
              src="/photo.png"
              alt={profile.shortName}
              fill
              className="object-cover object-top"
              sizes="28px"
            />
          </span>
          <span className="text-sm sm:text-base">{profile.shortName}</span>
          <span className="hidden text-xs font-normal text-slate-500 md:inline">
            / {profile.title}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-blue-50 text-blue-800"
                    : "text-slate-600 hover:bg-white/50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#contact"
            className="ml-2 rounded-lg border border-blue-400/60 bg-gradient-to-b from-blue-500 to-blue-700 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:from-blue-400 hover:to-blue-600"
          >
            Contact
          </Link>
          {hasCvPdf && (
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 rounded-lg border border-slate-200/80 bg-white/40 px-3 py-1.5 text-sm font-medium text-slate-700 backdrop-blur-sm transition hover:border-blue-400/60 hover:text-blue-800"
            >
              CV
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/80 bg-white/40 text-slate-700 backdrop-blur-sm hover:border-blue-400/60 hover:text-blue-800 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-white/50 bg-white/80 px-4 py-3 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                      active
                        ? "bg-blue-50 text-blue-800"
                        : "text-slate-700 hover:bg-white/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-lg border border-blue-400/60 bg-gradient-to-b from-blue-500 to-blue-700 px-3 py-2 text-center text-sm font-semibold text-white hover:from-blue-400 hover:to-blue-600"
              >
                Contact
              </Link>
            </li>
            {hasCvPdf && (
              <li>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-lg border border-slate-200/80 bg-white/40 px-3 py-2 text-center text-sm font-medium text-slate-700 backdrop-blur-sm"
                >
                  Download CV
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
