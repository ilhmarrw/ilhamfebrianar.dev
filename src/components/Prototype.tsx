import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';

// Hotspot box in % of the screen, so it scales with the phone frame.
export type Hotspot = { x: number; y: number; w: number; h: number; to: string; label: string };
export type Screen = { id: string; title: string; img?: string; hotspots: Hotspot[] };

const text = {
  en: { restart: 'Restart', hint: 'Tap the highlighted areas, like a Figma prototype.' },
  id: { restart: 'Ulangi', hint: 'Ketuk area yang menyala, seperti prototype Figma.' },
};

export default function Prototype({ screens, lang, device = 'phone' }: { screens: Screen[]; lang: 'en' | 'id'; device?: 'phone' | 'tablet' }) {
  const tablet = device === 'tablet';
  const s = text[lang];
  const [id, setId] = useState(screens[0].id);
  const [flash, setFlash] = useState(0);
  const screen = screens.find((x) => x.id === id) ?? screens[0];
  const step = screens.indexOf(screen);

  // Like Figma: tapping a dead area flashes the hotspots. In dev, it also logs % coords for mapping new hotspots.
  const onMiss = (e: MouseEvent<HTMLDivElement>) => {
    setFlash((n) => n + 1);
    if (import.meta.env.DEV) {
      const r = e.currentTarget.getBoundingClientRect();
      console.log(`${screen.id}: x ${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}  y ${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}`);
    }
  };

  return (
    <div className={`flex flex-col items-center gap-6 ${tablet ? '' : 'lg:flex-row lg:items-start lg:justify-center lg:gap-16'}`}>
      <div className={`shrink-0 bg-bezel shadow-2xl shadow-black/60 ring-1 ring-white/15 ${tablet ? 'w-full max-w-[860px] rounded-[32px] p-3 sm:p-4' : 'w-[300px] rounded-[44px] p-3'}`}>
        <div className={`relative w-full overflow-hidden bg-surface ${tablet ? 'aspect-[16/10] rounded-[14px]' : 'aspect-[9/20] rounded-[24px]'}`} onClick={onMiss}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={screen.id} className="absolute inset-0"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '-30%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}>
              {screen.img ? (
                <img src={screen.img} alt={screen.title} className="size-full object-cover" draggable={false} />
              ) : (
                // ponytail: placeholder until screenshots land in public/media
                <div className="flex size-full items-start justify-center p-6 pt-16 text-center text-sm text-muted">{screen.title}</div>
              )}
              {screen.hotspots.map((h) => (
                <button key={h.label} type="button" aria-label={h.label} title={h.label}
                  onClick={(e) => { e.stopPropagation(); setId(h.to); }}
                  style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
                  className={`absolute rounded-xl ${screen.img ? '' : 'border border-dashed border-accent/60 text-xs text-accent'}`}>
                  {!screen.img && h.label}
                  <span key={flash} className={`pointer-events-none absolute inset-0 rounded-xl bg-accent/25 ${flash ? 'animate-[flash_0.6s_ease-out_forwards]' : 'opacity-0'}`} />
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className={tablet ? 'max-w-3xl text-center' : 'max-w-sm text-center lg:pt-16 lg:text-left'}>
        <p className="text-sm text-muted">{s.hint}</p>
        <ol className={tablet ? 'mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2' : 'mt-6 space-y-2'}>
          {screens.map((x, i) => (
            <li key={x.id}>
              <button type="button" onClick={() => setId(x.id)}
                className={`text-left transition ${i === step ? 'font-semibold text-ink' : 'text-muted hover:text-ink'}`}>
                {String(i + 1).padStart(2, '0')} · {x.title}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setId(screens[0].id)} className="mt-6 font-medium text-accent hover:underline">↺ {s.restart}</button>
      </div>
    </div>
  );
}
