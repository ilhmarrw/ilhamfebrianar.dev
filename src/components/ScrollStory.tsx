import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export type Step = { title: string; body: string; media?: string };

// Feature list scrolls on the left, a pinned phone on the right swaps its screen per feature.
// On small screens each step shows its own phone inline instead.
export default function ScrollStory({ steps, device = 'phone' }: { steps: Step[]; device?: 'phone' | 'tablet' }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-16">
      <div>
        {steps.map((s, i) => (
          <section key={i} data-i={i} ref={(el) => { refs.current[i] = el; }}
            className="flex flex-col justify-center py-16 lg:min-h-[80vh] lg:py-0">
            <div className="mb-8 lg:hidden"><Phone step={s} device={device} /></div>
            <h3 className={`text-3xl font-bold tracking-tight transition-opacity sm:text-4xl ${i === active ? '' : 'lg:opacity-30'}`}>{s.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted">{s.body}</p>
          </section>
        ))}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-[10vh] flex h-[80vh] items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="w-full" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.35 }}>
              <Phone step={steps[active]} device={device} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Phone({ step, device }: { step: Step; device: 'phone' | 'tablet' }) {
  const tablet = device === 'tablet';
  return (
    <div className={`mx-auto bg-bezel shadow-2xl shadow-black/60 ring-1 ring-white/15 ${tablet ? 'w-full max-w-[520px] rounded-[28px] p-3' : 'w-[260px] rounded-[40px] p-2.5'}`}>
      <div className={`w-full overflow-hidden bg-surface ${tablet ? 'aspect-[16/10] rounded-[12px]' : 'aspect-[9/20] rounded-[22px]'}`}>
        {step.media?.endsWith('.mp4') ? (
          <video src={step.media} autoPlay muted loop playsInline className="size-full object-cover" aria-label={step.title} />
        ) : step.media ? (
          <img src={step.media} alt={step.title} className="size-full object-cover" />
        ) : (
          // ponytail: placeholder until real screen recordings land in public/media
          <div className="flex size-full items-center justify-center p-6 text-center text-sm text-muted">{step.title}</div>
        )}
      </div>
    </div>
  );
}
