import { motion } from "motion/react";

export default function About() {
  return (
    <section className="relative bg-off-white py-24 lg:py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-8">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="font-display text-[28px] md:text-[48px] leading-[1.1] tracking-[-0.02em] text-charcoal">
              "Kopi yang bicara,<br />ruang yang merangkul."
            </blockquote>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-[2px] bg-brass/40 mx-auto mt-6 origin-left"
            style={{ maxWidth: "120px" }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-body text-lg md:text-[18px] leading-[1.6] text-text-dark max-w-[65ch] mx-auto">
            Toneeto's hadir sebagai tempat di mana modern bertemu hangat. Dua lantai,
            dua dunia — indoor minimalis dengan kaca besar dan logam, outdoor rindang
            di bawah pepohonan.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-lg md:text-[18px] leading-[1.6] text-text-dark max-w-[65ch] mx-auto mt-4"
        >
          Bukan sekadar kafe. Tapi ruang untuk kembali.
        </motion.p>
      </div>
    </section>
  );
}
