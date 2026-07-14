import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 80);
  });

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
        scrolled ? "bg-charcoal/95 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <a href="#" className="font-display text-off-white text-xl tracking-[-0.02em] hover:text-brass transition-colors duration-300">
        TONEETO'S
      </a>
      <div className="flex items-center gap-6">
        <a
          href="#menu"
          className="hidden md:inline font-body text-sm text-off-white/70 hover:text-off-white transition-colors duration-300 uppercase tracking-[0.05em]"
        >
          Menu
        </a>
        <a
          href="#gallery"
          className="hidden md:inline font-body text-sm text-off-white/70 hover:text-off-white transition-colors duration-300 uppercase tracking-[0.05em]"
        >
          Galeri
        </a>
        <a
          href="#location"
          className="hidden md:inline font-body text-sm text-off-white/70 hover:text-off-white transition-colors duration-300 uppercase tracking-[0.05em]"
        >
          Lokasi
        </a>
        <a
          href="https://wa.me/6285163634722"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brass text-off-white px-6 py-2 md:px-8 md:py-2.5 text-xs md:text-sm uppercase tracking-[0.08em] font-medium transition-all duration-300 ease-out hover:bg-brass-light hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(184,145,92,0.3)] active:scale-[0.97]"
        >
          Reservasi
        </a>
      </div>
    </motion.nav>
  );
}
