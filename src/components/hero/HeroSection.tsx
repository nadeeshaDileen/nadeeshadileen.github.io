"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Component,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ArrowDownRight, ArrowRight, Compass, MapPin } from "lucide-react";
import {
  ARCHITECTURE_TAGS,
  type ArchitectureTag,
  type AssetsManifest,
  type FeaturedProject,
  type Profile,
} from "@/lib/content";

interface HeroSectionProps {
  profile: Profile;
  projects: FeaturedProject[];
  assets: AssetsManifest;
}

function HeroSkeleton() {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-gradient-to-b from-amber-100/70 via-emerald-50/70 to-emerald-100/80"
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-emerald-900/15 to-transparent" />
      <div className="absolute bottom-6 right-6 rounded-full border border-emerald-900/10 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur-sm">
        Loading Anuradhapura view...
      </div>
    </div>
  );
}

const LazyHeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <HeroSkeleton />,
});

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticHeroFallback({ hasHeroFallback }: { hasHeroFallback: boolean }) {
  if (hasHeroFallback) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-900">
        <Image
          src="/hero-fallback.jpg"
          alt="Stylised view over Anuradhapura with glowing project architecture markers"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-end justify-end overflow-hidden bg-gradient-to-b from-amber-50 via-emerald-50 to-emerald-100"
      aria-label="Stylised Anuradhapura horizon"
    >
      <svg
        viewBox="0 0 1200 520"
        className="h-full w-full object-cover opacity-85"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde6d2" />
            <stop offset="55%" stopColor="#d9ece3" />
            <stop offset="100%" stopColor="#b7dec9" />
          </linearGradient>
        </defs>
        <rect width="1200" height="520" fill="url(#skyGrad)" />
        <circle cx="930" cy="145" r="46" fill="#fef08a" opacity="0.85" />
        {/* Distant hills */}
        <path
          d="M0 360 Q180 300 360 340 T760 325 T1200 345 L1200 520 L0 520 Z"
          fill="#709b88"
          opacity="0.45"
        />
        {/* Plain */}
        <path
          d="M0 390 Q350 370 720 385 T1200 380 L1200 520 L0 520 Z"
          fill="#35684d"
        />
        {/* Wewa reservoir */}
        <ellipse cx="860" cy="435" rx="220" ry="34" fill="#4d8a96" opacity="0.82" />
        {/* Stylised white dagoba silhouettes */}
        <path
          d="M270 390 L270 360 Q270 285 335 285 Q400 285 400 360 L400 390 Z"
          fill="#f8faf9"
        />
        <rect x="323" y="270" width="24" height="16" fill="#f8faf9" />
        <polygon points="335,215 326,270 344,270" fill="#f8faf9" />
        <path
          d="M540 388 L540 366 Q540 315 585 315 Q630 315 630 366 L630 388 Z"
          fill="#f1f5f9"
        />
        <polygon points="585,260 578,315 592,315" fill="#f1f5f9" />
      </svg>
    </div>
  );
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

function getVisibilitySnapshot() {
  return document.visibilityState === "visible";
}

export function HeroSection({ profile, projects, assets }: HeroSectionProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [activeTag, setActiveTag] = useState<ArchitectureTag | "All">("All");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const isTabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true
  );
  const [isInView, setIsInView] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [mountCanvas, setMountCanvas] = useState(false);

  // Check WebGL capability and defer canvas mount until after first paint
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const testCanvas = document.createElement("canvas");
        const gl =
          testCanvas.getContext("webgl2") ||
          testCanvas.getContext("webgl") ||
          testCanvas.getContext("experimental-webgl");
        if (!gl) {
          setWebglFailed(true);
        }
      } catch {
        setWebglFailed(true);
      }
      setMountCanvas(true);
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  // Pause rendering when canvas wrapper scrolls off-screen
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Continuous scroll-driven progress over the hero section
  useEffect(() => {
    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.85);
      const passed = Math.max(0, -rect.top);
      scrollProgressRef.current = Math.min(1, passed / scrollable);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const fallbackView = <StaticHeroFallback hasHeroFallback={assets.hasHeroFallback} />;

  return (
    <section
      ref={containerRef}
      aria-label="Introduction and interactive Anuradhapura architecture map"
      className="relative border-b border-slate-200 bg-[#f8faf9]"
    >
      {/* Scroll track for camera journey */}
      <div className="relative min-h-[115vh] sm:min-h-[138vh]">
        <div
          ref={canvasWrapRef}
          className="sticky top-16 h-[74svh] min-h-[460px] w-full overflow-hidden sm:h-[82svh]"
        >
          {/* 3D Canvas or fallback */}
          <div className="absolute inset-0">
            {webglFailed ? (
              fallbackView
            ) : mountCanvas ? (
              <WebGLErrorBoundary fallback={fallbackView}>
                <LazyHeroCanvas
                  hasPhoto={assets.hasPhoto}
                  hasPhotoCutout={assets.hasPhotoCutout}
                  projects={projects}
                  activeTag={activeTag}
                  hoveredSlug={hoveredSlug}
                  onHoverSlug={setHoveredSlug}
                  onSelectProject={(slug) => router.push(`/projects/${slug}/`)}
                  scrollProgressRef={scrollProgressRef}
                  reducedMotion={reducedMotion}
                  isInView={isInView}
                  isTabVisible={isTabVisible}
                  onWebGLError={() => setWebglFailed(true)}
                />
              </WebGLErrorBoundary>
            ) : (
              <HeroSkeleton />
            )}
          </div>

          {/* Instant HTML headline overlay */}
          <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-4 py-6 sm:px-6 sm:py-10">
            <div className="pointer-events-auto max-w-xl rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-md sm:p-7">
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

            <div className="hidden sm:flex items-center justify-between text-xs font-medium text-slate-700">
              <span className="rounded-full border border-slate-200/80 bg-white/85 px-3 py-1 backdrop-blur-sm">
                Scroll to rise above Anuradhapura and inspect the architecture map
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible HTML architecture map filter & mirror links */}
      <div className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <Compass className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>Architecture Map</span>
            </div>

            <div
              role="group"
              aria-label="Filter architecture map markers by capability"
              className="flex flex-wrap gap-1.5"
            >
              {(["All", ...ARCHITECTURE_TAGS] as const).map((tag) => {
                const selected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTag(tag)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      selected
                        ? "bg-emerald-700 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-600/40 hover:text-emerald-800"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ordinary HTML links duplicating the 3D markers for keyboard, screen-reader & SEO parity */}
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {projects.map((project) => {
              const matches =
                activeTag === "All" || project.architectureTags.includes(activeTag);
              const isHighlighted = hoveredSlug === project.slug;
              return (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}/`}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onFocus={() => setHoveredSlug(project.slug)}
                    onBlur={() => setHoveredSlug(null)}
                    className={`block rounded-lg border px-3 py-2.5 text-left transition ${
                      matches
                        ? isHighlighted
                          ? "border-emerald-700 bg-emerald-50"
                          : "border-slate-200 bg-white hover:border-emerald-600/60 hover:bg-emerald-50/40"
                        : "border-slate-100 bg-slate-50/60 opacity-55"
                    }`}
                  >
                    <span className="block truncate text-xs font-semibold text-slate-900">
                      {project.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-slate-600">
                      {project.architectureTags.join(" · ")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
