"use client";

import Image from "next/image";
import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X, ZoomIn, ZoomOut } from "lucide-react";

export interface ViewerItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Heading shown above the thumbnail and in the popup */
  title?: string;
  /** Caption shown under the thumbnail and in the popup */
  caption?: string;
  /** "video" renders an HTML5 video with native controls. Defaults to "image". */
  kind?: "image" | "video";
}

type Variant = "diagram" | "gallery" | "single";

const ZOOM_STEPS = [1, 1.5, 2, 3, 4];

export function ImageViewer({ items, variant }: { items: ViewerItem[]; variant: Variant }) {
  const [index, setIndex] = useState<number | null>(null);
  const [zoomIndex, setZoomIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const isOpen = index !== null;
  const zoom = ZOOM_STEPS[zoomIndex];
  const current = index !== null ? items[index] : null;
  const isVideo = current?.kind === "video";

  const open = useCallback((i: number) => {
    setZoomIndex(0);
    setIndex(i);
  }, []);

  const close = useCallback(() => setIndex(null), []);

  const go = useCallback(
    (delta: number) => {
      setIndex((prev) => {
        if (prev === null) return prev;
        return (prev + delta + items.length) % items.length;
      });
      setZoomIndex(0);
    },
    [items.length]
  );

  const zoomBy = useCallback((delta: number) => {
    setZoomIndex((z) => Math.min(ZOOM_STEPS.length - 1, Math.max(0, z + delta)));
  }, []);

  // Sync the native dialog with state and lock page scroll while open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Keyboard shortcuts while open (Esc is handled by the dialog itself).
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const videoOpen = items[index ?? 0]?.kind === "video";
      if (e.key === "ArrowRight" && items.length > 1) {
        e.preventDefault(); // keep a focused video from also seeking
        go(1);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        e.preventDefault();
        go(-1);
      } else if (videoOpen) return;
      else if (e.key === "+" || e.key === "=") zoomBy(1);
      else if (e.key === "-") zoomBy(-1);
      else if (e.key === "0") setZoomIndex(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, index, items, go, zoomBy]);

  // Keep the zoomed image centred when the zoom level changes.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoomIndex, index]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || zoom === 1) return;
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    const d = drag.current;
    if (!el || !d) return;
    el.scrollLeft = d.left - (e.clientX - d.x);
    el.scrollTop = d.top - (e.clientY - d.y);
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const iconButton =
    "inline-flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <>
      {variant === "gallery" ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map((item, i) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`${item.kind === "video" ? "Play" : "Enlarge"}: ${item.title ?? item.caption ?? item.alt}`}
                className="group relative block w-full cursor-zoom-in"
              >
                {item.kind === "video" ? (
                  <>
                    <video
                      src={`${item.src}#t=0.1`}
                      preload="metadata"
                      muted
                      playsInline
                      aria-label={item.alt}
                      width={item.width}
                      height={item.height}
                      className="pointer-events-none h-auto w-full bg-slate-900"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-slate-900/20 transition group-hover:bg-slate-900/10">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-emerald-800 shadow-md">
                        <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-auto w-full"
                  />
                )}
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 opacity-90 shadow-sm backdrop-blur-sm transition group-hover:text-emerald-800">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </figure>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {items.map((item, i) => (
            <div key={item.src}>
              {item.title && (
                <h3 className="text-sm font-semibold text-slate-700">{item.title}</h3>
              )}
              <figure
                className={`${item.title ? "mt-2 " : ""}overflow-hidden rounded-2xl border border-slate-200 bg-white`}
              >
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`Enlarge: ${item.title ?? item.alt}`}
                  className="group relative block w-full cursor-zoom-in"
                >
                  {variant === "diagram" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="h-auto w-full"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      className="h-auto w-full object-cover"
                    />
                  )}
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition group-hover:border-emerald-600/50 group-hover:text-emerald-800">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </figure>
            </div>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={close}
        aria-label={current?.title ?? current?.alt ?? "Image viewer"}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-slate-950/95 p-0 backdrop:bg-slate-950"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 px-3 py-2 text-white sm:px-5">
              <div className="min-w-0">
                {current.title && (
                  <p className="truncate text-sm font-semibold">{current.title}</p>
                )}
                {items.length > 1 && (
                  <p className="text-xs text-white/70">
                    {(index ?? 0) + 1} of {items.length}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1">
                {!isVideo && (
                  <>
                <button
                  type="button"
                  className={iconButton}
                  onClick={() => zoomBy(-1)}
                  disabled={zoomIndex === 0}
                  aria-label="Zoom out"
                  title="Zoom out (-)"
                >
                  <ZoomOut className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="w-12 text-center text-xs tabular-nums text-white/80">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  className={iconButton}
                  onClick={() => zoomBy(1)}
                  disabled={zoomIndex === ZOOM_STEPS.length - 1}
                  aria-label="Zoom in"
                  title="Zoom in (+)"
                >
                  <ZoomIn className="h-5 w-5" aria-hidden="true" />
                </button>
                  </>
                )}
                <button
                  type="button"
                  className={`${iconButton} ml-2 bg-white/10`}
                  onClick={close}
                  aria-label="Close"
                  title="Close (Esc)"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative min-h-0 flex-1">
              <div
                ref={scrollRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onDoubleClick={() => {
                  if (!isVideo) setZoomIndex((z) => (z === 0 ? 2 : 0));
                }}
                onClick={(e) => {
                  if (e.target === e.currentTarget && zoom === 1) close();
                }}
                className={`h-full overflow-auto px-3 pb-3 sm:px-5 sm:pb-5 ${
                  isVideo
                    ? ""
                    : zoom > 1
                      ? dragging
                        ? "cursor-grabbing"
                        : "cursor-grab"
                      : "cursor-zoom-in"
                }`}
              >
                <div className="flex min-h-full items-center justify-center">
                  {isVideo ? (
                    <video
                      key={current.src}
                      src={current.src}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={current.alt}
                      style={{ maxWidth: "100%", maxHeight: "calc(100dvh - 9rem)", width: "auto", height: "auto" }}
                      className="rounded-lg bg-black shadow-2xl"
                    />
                  ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={current.src}
                    alt={current.alt}
                    draggable={false}
                    style={
                      zoom === 1
                        ? { maxWidth: "100%", maxHeight: "calc(100dvh - 9rem)", width: "auto", height: "auto" }
                        : { width: `${zoom * 100}%`, maxWidth: "none", height: "auto" }
                    }
                    className="select-none rounded-lg bg-white shadow-2xl"
                  />
                  )}
                </div>
              </div>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous item"
                    className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/70 text-white shadow-lg transition hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-white sm:left-4"
                  >
                    <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next item"
                    className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/70 text-white shadow-lg transition hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-white sm:right-4"
                  >
                    <ChevronRight className="h-6 w-6" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

          </div>
        )}
      </dialog>
    </>
  );
}
