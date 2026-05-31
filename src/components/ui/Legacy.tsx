import hulasGroupMap from "../../assets/hulasgroupmap.jpeg";
import Container from "../common/Container";
import { motion } from "framer-motion";

const imageVariant = {
  hidden: {
    opacity: 0,
    x: -30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const contentVariant = {
  hidden: {
    opacity: 0,
    x: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Legacy() {
  return (
    <section className="w-full bg-background py-12 sm:py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-5 md:gap-16">
          <motion.div
            variants={imageVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative col-span-3 overflow-hidden rounded-3xl"
          >
            <img
              src={hulasGroupMap}
              alt="Brand Legacy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-tr from-black/20 to-transparent" />
          </motion.div>

          <motion.div
            variants={contentVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="col-span-2 space-y-6"
          >
            <p className="text-sm font-medium tracking-widest text-tertiarytext">
              OUR LEGACY
            </p>

            <h2 className="text-3xl font-semibold leading-tight text-primarytext md:text-5xl">
              <span className="flex">
                <span className="mr-3 text-primary">Built</span>
                on Trust,
              </span>
              <span className="text-primary">Rooted</span> in Nepal
            </h2>

            <p className="text-base text-secondarytext">
              For years, we have been committed to delivering reliable solutions
              for Nepali homes. Our legacy is built on consistency, trust, and
              craftsmanship that stands the test of time.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
