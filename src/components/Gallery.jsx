import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRef, useState, useEffect } from "react";

const galleryItems = [
  {
    img: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
    title: "Indoor — Modern Minimalis",
    desc: "Ruangan luas ber-AC, WiFi kencang, colokan di setiap sudut",
  },
  {
    img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80",
    title: "Outdoor — Natural Vibes",
    desc: "Pepohonan rindang, udara segar, suasana santai",
  },
  {
    img: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=800&q=80",
    title: "Meeting Room",
    desc: "Private, AC, proyektor, kapasitas 10 orang",
  },
  {
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    title: "Specialty Coffee",
    desc: "Kopi dari biji pilihan, diseduh oleh barista berpengalaman",
  },
  {
    img: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800&q=80",
    title: "Signature Beverages",
    desc: "Lychee Tea, Caramel Frappuccino, dan minuman spesial lainnya",
  },
  {
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    title: "Dinner Experience",
    desc: "Romantis, elegant, cocok untuk date night spesial",
  },
];

function GalleryRow({ item, index }) {
  const isFotoKiri = index % 2 === 0;
  const baseDelay = index * 0.12;
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  const [dir, setDir] = useState("down");
  const prevY = useRef(0);

  const { scrollY } = useScroll();

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
        setShow(true);
        setDir("down");
      }
    }
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const goingDown = y > prevY.current;
    const goingUp = y < prevY.current;

    if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
      setShow(true);
      setDir(goingDown ? "down" : "up");
    }

    if (goingUp && rect.top > window.innerHeight + 200) {
      setShow(false);
    }

    prevY.current = y;
  });

  return (
    <div ref={ref} className="grid grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 items-center">
      <motion.div
        initial={{ opacity: 0, x: isFotoKiri ? -40 : 40 }}
        animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: isFotoKiri ? -40 : 40 }}
        transition={show
          ? dir === "down"
            ? { duration: 0.8, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0 }
          : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {isFotoKiri ? (
          <img
            src={item.img}
            alt={item.title}
            className="w-full aspect-[4/3] object-cover transition-all duration-400 ease-out hover:scale-[1.03] hover:ring-1 hover:ring-brass/50"
          />
        ) : (
          <div className="py-4 md:py-8 text-right">
            <h4 className="font-display text-lg md:text-xl lg:text-[24px] leading-[1.2] text-charcoal mb-2">
              {item.title}
            </h4>
            <p className="font-body text-xs md:text-sm text-muted">
              {item.desc}
            </p>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={show ? { scale: 1 } : { scale: 0 }}
        transition={show
          ? dir === "down"
            ? { type: "spring", stiffness: 250, damping: 18, delay: baseDelay + 0.1 }
            : { duration: 0 }
          : { type: "spring", stiffness: 250, damping: 18, delay: 0 }}
        className="relative z-10 w-3 h-3 bg-brass rounded-full flex-shrink-0"
      />

      <motion.div
        initial={{ opacity: 0, x: isFotoKiri ? 40 : -40 }}
        animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: isFotoKiri ? 40 : -40 }}
        transition={show
          ? dir === "down"
            ? { duration: 0.8, delay: baseDelay, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0 }
          : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {!isFotoKiri ? (
          <img
            src={item.img}
            alt={item.title}
            className="w-full aspect-[4/3] object-cover transition-all duration-400 ease-out hover:scale-[1.03] hover:ring-1 hover:ring-brass/50"
          />
        ) : (
          <div className="py-4 md:py-8 text-left">
            <h4 className="font-display text-lg md:text-xl lg:text-[24px] leading-[1.2] text-charcoal mb-2">
              {item.title}
            </h4>
            <p className="font-body text-xs md:text-sm text-muted">
              {item.desc}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function Gallery() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="gallery" ref={sectionRef} className="relative bg-off-white py-24 lg:py-32 px-4 md:px-6 lg:px-8 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-[28px] md:text-[40px] leading-[1.1] text-charcoal text-center mb-16 md:mb-20"
      >
        Suasana
      </motion.h2>

      <div className="mx-auto max-w-5xl relative">
        <motion.div
          style={{ scaleY: lineScaleY, originY: 0 }}
          className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-brass/50 -translate-x-1/2"
        />

        <div className="space-y-12 md:space-y-16">
          {galleryItems.map((item, i) => (
            <GalleryRow key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
