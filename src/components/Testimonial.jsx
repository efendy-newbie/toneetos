import { motion, animate, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";

const reviews = [
  { text: "Tempatnya cozy banget, cocok buat nongkrong sama temen-temen", name: "Tutut W.", stars: 5 },
  { text: "The atmosphere was excellent! Perfect place for having formal dinner", name: "Kristia S.", stars: 4 },
  { text: "All food are delicious. they have great beverages. Very recommended!", name: "Ryan R.", stars: 5 },
  { text: "I really love this place. It's perfect for a dinner date, very cozy", name: "Fyodor D.", stars: 5 },
  { text: "Simple yet very aesthetic and nice. The service is amazing", name: "Eugenia C.", stars: 5 },
  { text: "Pelayanan ramah, tempat bersih, wifi kencang. Recommended buat WFC", name: "Google Review", stars: 5 },
  { text: "Makanan enak, porsi besar, harga terjangkau. Happy Lunch 25K recommended", name: "Google Review", stars: 5 },
  { text: "Tempatnya aesthetic banget! cocok buat foto-foto", name: "Google Review", stars: 4 },
  { text: "Meeting room nyaman, AC dingin, proyektor ada", name: "Google Review", stars: 4 },
];

function StarRating({ count }) {
  return (
    <span className="flex gap-0.5 mb-2">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#B8915C">
          <path d="M6 0l1.86 3.77L12 4.33l-3 2.92.71 4.13L6 8.92l-3.71 2.46.71-4.13-3-2.92 4.14-.56L6 0z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ text, name, stars }) {
  return (
    <div className="flex-shrink-0 w-[280px] md:w-[300px] p-5 border border-brass/20 bg-white/5 rounded-none">
      <StarRating count={stars} />
      <p className="font-body text-sm md:text-[14px] text-off-white/85 leading-[1.5] mb-3">"{text}"</p>
      <p className="font-body text-xs text-muted">— {name}</p>
    </div>
  );
}

function AnimatedRating() {
  const count = useMotionValue(0);
  const rounded = useTransform(() => count.get().toFixed(1));

  useEffect(() => {
    const controls = animate(count, 4.6, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, []);

  return (
    <motion.span className="tabular-nums">{rounded}</motion.span>
  );
}

export default function Testimonial() {
  return (
    <section className="relative bg-charcoal py-24 lg:py-32 overflow-hidden">
      <div className="grain-overlay" />

      <div className="relative z-10 text-center mb-12 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[28px] md:text-[40px] leading-[1.1] text-off-white mb-3"
        >
          Apa Kata Mereka
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-xs md:text-sm uppercase tracking-[0.15em] text-brass"
        >
          ⭐{' '}
          <span className="inline-block min-w-[2ch] text-left">
            <AnimatedRating />
          </span>
          {' · 998 Review'}
        </motion.p>
      </div>

      <div className="relative z-10 marquee-container w-full overflow-hidden">
        <div className="marquee-track flex gap-4" style={{ animation: "marquee 40s linear infinite" }}>
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
