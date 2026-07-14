import { motion, useScroll, useTransform } from "motion/react";

const heroText = "TONEETO'S";

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, -80]);
  const bgScale = useTransform(scrollY, [0, 600], [1, 1.05]);

  return (
    <section className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-charcoal">
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/0 via-charcoal/20 to-charcoal/60" />
      </motion.div>

      <div className="grain-overlay" />

      <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 px-6 text-center">
        <div className="flex flex-wrap justify-center">
          {heroText.split("").map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.12,
                delay: 0.5 + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-off-white font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(2.5rem,12vw,4rem)] md:text-[clamp(3.5rem,10vw,8rem)]"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5 + heroText.length * 0.05 + 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="font-body text-off-white/85 text-lg md:text-xl tracking-wide"
        >
          Kitchen & Coffee — Kediri
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.5 + heroText.length * 0.05 + 0.3 + 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex flex-col md:flex-row gap-3 md:gap-4 mt-2"
        >
          <a
            href="https://wa.me/6285163634722"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brass text-off-white px-8 py-3 md:px-10 md:py-4 text-sm uppercase tracking-[0.08em] font-medium transition-all duration-300 ease-out hover:bg-brass-light hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(184,145,92,0.3)] active:scale-[0.97] text-center"
          >
            Reservasi
          </a>
          <a
            href="#location"
            className="border border-brass text-brass px-8 py-3 md:px-10 md:py-4 text-sm uppercase tracking-[0.08em] font-medium transition-all duration-300 ease-out hover:bg-brass/10 hover:border-brass-light hover:text-brass-light hover:translate-y-[-2px] active:scale-[0.97] text-center"
          >
            Datang Langsung
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.6,
          delay: 0.5 + heroText.length * 0.05 + 0.3 + 0.2 + 0.3,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animation: "scroll-bounce 2s ease-in-out infinite" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-off-white/60">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
