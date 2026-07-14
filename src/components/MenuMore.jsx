import { motion } from "motion/react";

export default function MenuMore() {
  return (
    <section className="bg-off-white py-12 md:py-16 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30% 0px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-sm md:text-base text-muted mb-4"
        >
          Lihat Menu Selengkapnya
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30% 0px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          href="https://maps.google.com/?cid=10839734"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-brass text-brass px-8 py-3 md:px-10 md:py-4 text-sm uppercase tracking-[0.08em] font-medium transition-all duration-300 ease-out hover:bg-brass/10 hover:border-brass-light hover:text-brass-light hover:translate-y-[-2px] active:scale-[0.97]"
        >
          Lihat Menu Lengkap →
        </motion.a>
      </div>
    </section>
  );
}
