import { motion } from "motion/react";

export default function Location() {
  return (
    <section id="location" className="bg-off-white py-24 lg:py-32 px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30% 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-[28px] md:text-[40px] leading-[1.1] text-charcoal mb-8">
              Temukan Kami
            </h2>

            <div className="space-y-5 font-body text-base md:text-[18px] text-text-dark leading-[1.6]">
              <div className="flex items-start gap-3">
                <span className="text-brass text-lg mt-0.5">📍</span>
                <div>
                  <p className="font-medium">Jl. Sultan Agung No.25</p>
                  <p className="text-muted text-sm">Setono Pande, Kec. Kota, Kediri</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-brass text-lg mt-0.5">⏰</span>
                <div>
                  <p className="font-medium">Senin — Kamis</p>
                  <p className="text-muted text-sm">10:00 — 22:00</p>
                  <p className="font-medium mt-1">Jumat — Minggu</p>
                  <p className="text-muted text-sm">10:00 — 23:00</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-brass text-lg mt-0.5">📞</span>
                <a href="tel:+6285163634722" className="text-text-dark hover:text-brass transition-colors duration-300">
                  0851-6363-4722
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-brass text-lg mt-0.5">📷</span>
                <a href="https://instagram.com/toneetos" target="_blank" rel="noopener noreferrer" className="text-text-dark hover:text-brass transition-colors duration-300">
                  @toneetos
                </a>
              </div>

              <div className="pt-4">
                <a
                  href="https://wa.me/6285163634722"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-brass text-off-white px-8 py-3 md:px-10 md:py-4 text-sm uppercase tracking-[0.08em] font-medium transition-all duration-300 ease-out hover:bg-brass-light hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(184,145,92,0.3)] active:scale-[0.97]"
                  style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
                >
                  Reservasi via WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30% 0px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full aspect-[4/3] bg-[#E8E5DF] flex items-center justify-center">
              <a
                href="https://maps.google.com/?q=Toneeto's+Kitchen+%26+Coffee,+Jl.+Sultan+Agung+No.25,+Kediri"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-text-dark font-body text-sm hover:text-brass transition-colors duration-300"
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-3 text-brass">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor" />
                </svg>
                <span className="block uppercase tracking-[0.08em] text-sm font-medium">
                  Buka di Google Maps →
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
