"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Img = { url: string; alt: string; width: number; height: number };

const MIN_ZOOM = 1;
const MAX_ZOOM = 5;
const HOVER_ZOOM = 2.5;

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

// Product photos with a hover magnifier, thumbnails, and a full-screen viewer
// that zooms in and out with buttons, the mouse wheel, double-click or pinch.
export function ProductGallery({ images }: { images: Img[] }) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const current = images.at(index);

  if (!current) return <div className="aspect-[4/3] bg-stone-200" />;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHover({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setHover(null)}
        className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-stone-200"
        aria-label="Open full-screen viewer with zoom"
      >
        <Image
          src={current.url}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover transition-transform duration-200 ease-out"
          style={hover ? { transform: `scale(${HOVER_ZOOM})`, transformOrigin: `${hover.x}% ${hover.y}%` } : undefined}
          unoptimized={current.url.endsWith(".svg")}
        />
        <span className="pointer-events-none absolute right-4 bottom-4 bg-stone-50/90 px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase">
          Click to zoom
        </span>
      </button>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((img, i) => (
            <button
              key={img.url}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative aspect-[4/3] overflow-hidden bg-stone-200 outline-offset-2 ${i === index ? "outline outline-1 outline-charcoal" : "opacity-70 hover:opacity-100"}`}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
            >
              <Image src={img.url} alt="" fill sizes="12vw" className="object-cover" unoptimized={img.url.endsWith(".svg")} />
            </button>
          ))}
        </div>
      )}

      {open && <Lightbox images={images} start={index} onClose={(i) => { setIndex(i); setOpen(false); }} />}
    </div>
  );
}

function Lightbox({ images, start, onClose }: { images: Img[]; start: number; onClose: (index: number) => void }) {
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStart = useRef<{ dist: number; zoom: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const current = images.at(index) ?? images[0];

  const setZoomClamped = useCallback((z: number) => {
    const next = clamp(z, MIN_ZOOM, MAX_ZOOM);
    setZoom(next);
    if (next === 1) setPan({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + images.length) % images.length);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    },
    [images.length],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(index);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") setZoomClamped(zoom + 0.5);
      else if (e.key === "-") setZoomClamped(zoom - 0.5);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, onClose, setZoomClamped, zoom]);

  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinchStart.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom };
      dragStart.current = null;
    } else if (pointers.current.size === 1 && zoom > 1) {
      dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinchStart.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      setZoomClamped((pinchStart.current.zoom * dist) / pinchStart.current.dist);
    } else if (dragStart.current) {
      setPan({
        x: dragStart.current.panX + (e.clientX - dragStart.current.x),
        y: dragStart.current.panY + (e.clientY - dragStart.current.y),
      });
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchStart.current = null;
    if (pointers.current.size === 0) dragStart.current = null;
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col bg-black text-stone-50">
      <div className="flex items-center justify-between px-5 py-4 text-sm">
        <span>
          {index + 1} / {images.length}
        </span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setZoomClamped(zoom - 0.5)} disabled={zoom <= MIN_ZOOM} className="h-10 w-10 border border-stone-600 text-lg disabled:opacity-30" aria-label="Zoom out">
            −
          </button>
          <span className="w-14 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoomClamped(zoom + 0.5)} disabled={zoom >= MAX_ZOOM} className="h-10 w-10 border border-stone-600 text-lg disabled:opacity-30" aria-label="Zoom in">
            +
          </button>
          <button type="button" onClick={() => setZoomClamped(1)} className="h-10 border border-stone-600 px-3 text-xs tracking-widest uppercase" aria-label="Reset zoom">
            Fit
          </button>
          <button ref={closeRef} type="button" onClick={() => onClose(index)} className="ml-4 h-10 border border-stone-600 px-4 text-xs tracking-widest uppercase">
            Close
          </button>
        </div>
      </div>

      <div
        className={`relative flex-1 touch-none overflow-hidden select-none ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={(e) => setZoomClamped(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15))}
        onDoubleClick={() => setZoomClamped(zoom > 1 ? 1 : 2.5)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- full-size original needed for deep zoom */}
        <img
          src={current.url}
          alt={current.alt}
          draggable={false}
          className="absolute inset-0 m-auto max-h-full max-w-full object-contain transition-transform duration-100"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        />
      </div>

      {images.length > 1 && (
        <div className="flex justify-center gap-4 py-4">
          <button type="button" onClick={() => go(-1)} className="border border-stone-600 px-5 py-2 text-xs tracking-widest uppercase">
            Previous
          </button>
          <button type="button" onClick={() => go(1)} className="border border-stone-600 px-5 py-2 text-xs tracking-widest uppercase">
            Next
          </button>
        </div>
      )}
    </div>
  );
}
