import { ShieldCheck, Globe, Zap, MapPin } from "lucide-react";
import Container from "../common/Container";
import { motion } from "framer-motion";

const items = [
  {
    title: "Trusted Brand",
    description: "Built on years of customer trust and reliability.",
    icon: ShieldCheck,
  },
  {
    title: "Nationwide Service",
    description: "Strong service network across Nepal.",
    icon: Globe,
  },
  {
    title: "Energy Efficient",
    description: "Designed for lower energy consumption.",
    icon: Zap,
  },
  {
    title: "Built for Nepal",
    description: "Engineered for local lifestyle and needs.",
    icon: MapPin,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const iconVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: 0.15,
      ease: "easeOut" as const,
    },
  },
};

export default function Infographics() {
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
            WHY CHOOSE US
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
            Built on Trust & Innovation
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: {
                    duration: 0.2,
                  },
                }}
                className="group rounded-3xl p-6 text-center transition-all duration-300"
              >
                <motion.div
                  variants={iconVariants}
                  className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 transition-all duration-300 group-hover:scale-110 group-hover:bg-slate-100"
                >
                  <Icon
                    className="h-6 w-6 text-slate-600 transition-all duration-300 group-hover:text-slate-900"
                    strokeWidth={1.5}
                  />
                </motion.div>

                <h3 className="text-lg font-medium text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
