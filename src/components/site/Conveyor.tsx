import { useCallback, useEffect, useRef, useState } from "react";
import { dishes } from "@/lib/restaurant";

const N = dishes.length;
const STEP = (Math.PI * 2) / N;
const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * Circular food conveyor: plates ride a ring whose centre sits below the stage,
 * so only the top arc is visible. Position is a continuous "offset" in dish units,
 * driven by autoplay, drag/flick inertia, or easing to a snapped target.
 */
export function Conveyor() {
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const offset = useRef(0);
  const velocity = useRef(0);
  const target = useRef<number | null>(0);
  const drag = useRef<{ x: number; t: number; start: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [radius, setRadius] = useState(520);
  const playingRef = useRef(true);
  const hover = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) { setPlaying(false); playingRef.current = false; }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => { playingRef.current = playing; if (playing) target.current = null; }, [playing]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const e = entries[0]; if (!e) return;
      const w = e.contentRect.width;
      setRadius(Math.min(520, w < 640 ? w * 0.8 : w * 0.62));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = useCallback(() => {
    const plateSize = radius * 0.5;
    plateRefs.current.forEach((el, i) => {
      if (!el) return;
      const a = (i - offset.current) * STEP;
      const wrapped = Math.atan2(Math.sin(a), Math.cos(a));
      const x = Math.sin(wrapped) * radius;
      const y = -Math.cos(wrapped) * radius;
      const front = Math.cos(wrapped);
      const scale = 0.55 + 0.45 * Math.max(0, front);
      el.style.width = `${plateSize}px`;
      el.style.height = `${plateSize}px`;
      el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale}) rotate(${wrapped * 20}deg)`;
      el.style.opacity = String(Math.max(0, Math.min(1, front * 1.6 + 0.2)));
      el.style.zIndex = String(Math.round(front * 100) + 100);
      el.style.pointerEvents = front > 0.2 ? "auto" : "none";
    });
    const idx = mod(Math.round(offset.current), N);
    setActive((p) => (p === idx ? p : idx));
  }, [radius]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag.current) {
        if (Math.abs(velocity.current) > 0.02) {
          offset.current += velocity.current * dt;
          velocity.current *= Math.pow(0.04, dt);
          if (Math.abs(velocity.current) <= 0.02) target.current = Math.round(offset.current);
        } else if (target.current !== null) {
          const d = target.current - offset.current;
          offset.current += reduced ? d : d * Math.min(1, dt * 7);
          if (Math.abs(d) < 0.001) { offset.current = target.current; }
        } else if (playingRef.current && !hover.current) {
          offset.current += dt * 0.22;
        }
      }
      layout();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [layout, reduced]);

  const goTo = (i: number) => {
    // shortest path to dish i
    const cur = offset.current;
    const base = Math.round(cur);
    let d = mod(i - mod(base, N), N);
    if (d > N / 2) d -= N;
    velocity.current = 0;
    target.current = base + d;
    setPlaying(false);
  };
  const step = (dir: number) => goTo(mod(Math.round(target.current ?? offset.current) + dir, N));

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, t: performance.now(), start: offset.current, moved: false };
    velocity.current = 0;
    target.current = null;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    const now = performance.now();
    const prev = offset.current;
    offset.current = d.start - dx / (radius * 0.75);
    const dtt = Math.max(1, now - d.t) / 1000;
    velocity.current = (offset.current - prev) / dtt;
    d.t = now;
    d.start = offset.current;
    d.x = e.clientX;
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) {
      setPlaying(false);
      velocity.current = Math.max(-8, Math.min(8, velocity.current));
      if (reduced || Math.abs(velocity.current) < 0.3) { velocity.current = 0; target.current = Math.round(offset.current); }
    } else {
      velocity.current = 0;
      if (target.current === null) target.current = Math.round(offset.current);
    }
  };

  const dish = dishes[active]!;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="order-2 lg:order-1">
        <div
          key={dish.name}
          className="fade-up frame bg-card/60 p-6 backdrop-blur sm:p-8"
          aria-live="polite"
        >
          <p className="eyebrow">Now serving · {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</p>
          <h3 className="mt-3 text-4xl text-cream sm:text-5xl">{dish.name}</h3>
          <p className="mt-1 text-sm italic text-gold">{dish.tag}</p>
          <p className="mt-4 max-w-md text-muted-foreground">{dish.note}</p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => step(-1)} className="btn-line px-4" aria-label="Previous dish">←</button>
          <button type="button" onClick={() => setPlaying((p) => !p)} className="btn-line" aria-pressed={playing} aria-label={playing ? "Pause conveyor" : "Play conveyor"}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => step(1)} className="btn-line px-4" aria-label="Next dish">→</button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Choose a dish">
          {dishes.map((d, i) => (
            <button
              key={d.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-gold" : "w-2 bg-gold/30 hover:bg-gold/60"}`}
              aria-label={d.name}
            />
          ))}
        </div>
      </div>

      <div
        ref={stageRef}
        style={{ height: radius * 1.05 }}
        className="relative order-1 cursor-grab touch-pan-y select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing lg:order-2"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Signature dishes conveyor. Use left and right arrow keys to browse."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
      >
        <div className="stage-glow absolute inset-0" />
        {/* the ring centre sits below the stage */}
        <div className="absolute left-1/2" style={{ top: radius * 1.45 }}>
          <div className="belt absolute rounded-full" style={{ width: radius * 2, height: radius * 2, left: -radius, top: -radius }} />
          <div className="belt absolute rounded-full opacity-50" style={{ width: radius * 2.5, height: radius * 2.5, left: -radius * 1.25, top: -radius * 1.25 }} />
          {dishes.map((d, i) => (
            <button
              key={d.name}
              ref={(el) => { plateRefs.current[i] = el; }}
              type="button"
              onClick={() => { if (!drag.current) goTo(i); }}
              className="plate group absolute left-0 top-0 overflow-hidden rounded-full border-4 border-card bg-card will-change-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
              aria-label={`Show ${d.name}`}
              tabIndex={-1}
            >
              <img src={d.img} alt={d.name} draggable={false} width={400} height={400} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </button>
          ))}
        </div>
        <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          Drag · Flick · Tap a plate
        </p>
      </div>
    </div>
  );
}
