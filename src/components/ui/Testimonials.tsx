import { motion } from "framer-motion";
import Container from "../common/Container";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const statVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.96,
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

export default function Testimonials() {
  const stats = [
    {
      value: "15+",
      label: "Years of Service",
    },
    {
      value: "250K+",
      label: "Households Served",
    },
    {
      value: "120+",
      label: "Authorized Dealers",
    },
    {
      value: "45+",
      label: "Service Centers",
    },
  ];

  return (
    <section className="py-12 sm:py-24 md:py-32 bg-background overflow-hidden">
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
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium tracking-wider text-primary uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <span>Trusted Nationwide</span>
          </motion.p>

          <motion.h2
            className="mt-6 text-4xl md:text-6xl font-semibold text-text leading-tight"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            Reliability Built
            <br />
            Over Generations
          </motion.h2>
          <motion.p
            className="mt-4 max-w-2xl mx-auto text-tertiarytext"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            Trusted by households across Nepal with dependable products,
            nationwide support, and a commitment to quality that continues to
            grow year after year.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={statVariants}
              whileHover={{
                y: -6,
                transition: {
                  duration: 0.2,
                },
              }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-8"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-150" />

              <div className="relative">
                <motion.div
                  initial={{
                    opacity: 0,
                    clipPath: "inset(100% 0 0 0)",
                  }}
                  whileInView={{
                    opacity: 1,
                    clipPath: "inset(0% 0 0 0)",
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                  className="text-3xl font-semibold md:text-5xl text-primarytext"
                >
                  {stat.value}
                </motion.div>

                <div className="mt-4 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primarytext" />
                  <span className="font-medium text-primarytext">
                    {stat.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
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
          <div className="mt-16 relative overflow-hidden rounded-[32px] bg-primary p-10 md:p-14">
            <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent" />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div>
                <p className="text-white/80 uppercase tracking-wider text-sm">
                  Our Commitment
                </p>

                <h3 className="mt-3 text-3xl md:text-4xl font-semibold text-white">
                  Delivering Comfort,
                  <br />
                  Reliability & Innovation
                </h3>
              </div>

              <div className="lg:max-w-md">
                <p className="text-white/90 leading-relaxed">
                  From modern kitchens to everyday essentials, our products are
                  designed to enhance the way Nepalese families live, work, and
                  connect.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
