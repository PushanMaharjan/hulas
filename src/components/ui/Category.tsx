import ac from "../../assets/ac.webp";
import refri from "../../assets/refri.avif";
import wash from "../../assets/wasing.avif";
import oven from "../../assets/micro.jpeg";
import smart from "../../assets/smart.avif";
import tv from "../../assets/tv.avif";
import stove from "../../assets/stove.webp";
import { motion } from "framer-motion";
import Container from "../common/Container";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Refrigerators",
    image: refri,
    height: "h-[420px]",
  },
  {
    title: "Washing Machines",
    image: wash,
    height: "h-[260px]",
  },
  {
    title: "Kitchen Appliances",
    image: stove,
    height: "h-[300px]",
  },
  {
    title: "Microwaves",
    image: oven,
    height: "lg:h-[380px] h-[296px]",
  },
  {
    title: "Air Conditioners",
    image: ac,
    height: "h-[200px]",
  },
  {
    title: "Smart Living",
    image: smart,
    height: "lg:h-[256px] h-[260px]",
  },
  {
    title: "Appliances",
    image: tv,
    height: "h-[211px] md:h-[200px]",
  },
];

export default function Category() {
  return (
    <section className="w-full bg-white py-12 sm:py-24 md:py-32">
      <Container>
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <motion.p
            className="text-sm font-medium tracking-widest text-tertiarytext"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            CATEGORIES
          </motion.p>

          <motion.h2
            className="mt-3 text-3xl font-semibold text-primarytext md:text-5xl"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            Designed for Modern Living
          </motion.h2>
        </motion.div>

        <motion.div
          className="columns-2 sm:columns-2 lg:columns-3 gap-3  md:gap-6 md:space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={{
                hidden: {
                  opacity: 0,
                  scale: 0.92,
                  y: 30,
                },
                show: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: {
                    duration: 0.7,
                    ease: "easeOut",
                  },
                },
              }}
              className="group cursor-pointer relative mb-3 md:mb-6 overflow-hidden rounded-3xl break-inside-avoid"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${cat.height}`}
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5">
                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.2,
                    duration: 0.5,
                  }}
                  className="text-lg font-medium text-white"
                >
                  {cat.title}
                </motion.h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-14 flex items-center justify-center">
          <div className="text-center">
            <p className="text-tertiarytext text-sm mb-3">
              Explore our complete catalog of products
            </p>

            <motion.button
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              className="group cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Explore More
              <ArrowRight size={20} />
            </motion.button>
          </div>
        </div>
      </Container>
    </section>
  );
}
