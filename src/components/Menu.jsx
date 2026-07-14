import { motion } from "motion/react";
import { useRef } from "react";

const menuItems = [
  {
    name: "Oma Biefstuk",
    desc: "Bistik Belanda-Indonesia, 3 hari masak",
    price: "Rp55.000",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
  },
  {
    name: "Mushroom Steak",
    desc: "Daging juicy, saus jamur gurih",
    price: "Rp55.000",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
  },
  {
    name: "Spaghetti Aglio Olio Chicken",
    desc: "Italia dengan sentuhan lokal",
    price: "Rp45.000",
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
  },
  {
    name: "Nasi Daun Jeruk Ayam Bawang",
    desc: "Aroma daun jeruk menggugah selera",
    price: "Rp35.000",
    img: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=800&q=80",
  },
  {
    name: "Mentai Chicken Rice",
    desc: "Japanese fusion favorit",
    price: "Rp40.000",
    img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80",
  },
  {
    name: "Iga Asam Pedas",
    desc: "Kuah segar, daging empuk",
    price: "Rp55.000",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  },
];

function MenuItem({ item, index }) {
  const ref = useRef(null);
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative bg-off-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, clipPath: "inset(5%)" }}
          whileInView={{ opacity: 1, scale: 1, clipPath: "inset(0%)" }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={`${isLeft ? "order-1" : "order-2"} overflow-hidden`}
        >
          <img
            src={item.img}
            alt={item.name}
            className="w-full aspect-[4/3] object-cover transition-all duration-400 ease-out hover:scale-[1.02]"
          />
        </motion.div>

        <div className={`flex flex-col justify-center px-8 md:px-12 lg:px-16 py-8 md:py-12 ${isLeft ? "order-2" : "order-1"}`}>
          <motion.h3
            initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-30% 0px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-2xl md:text-[24px] leading-[1.2] text-charcoal mb-2"
          >
            {item.name}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30% 0px" }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-base text-muted mb-3"
          >
            {item.desc}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30% 0px" }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-xl font-bold text-charcoal"
          >
            {item.price}
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40% 0px" }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="h-[1px] bg-brass/30 origin-center mx-8 md:mx-16"
      />
    </div>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="bg-off-white">
      <div className="pt-24 pb-12 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[28px] md:text-[40px] leading-[1.1] text-charcoal"
        >
          Menu
        </motion.h2>
      </div>
      {menuItems.map((item, i) => (
        <MenuItem key={i} item={item} index={i} />
      ))}
    </section>
  );
}
