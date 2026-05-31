import Button from "../common/Button";
import heroVideo from "../../assets/heroo.webm";
import Container from "../common/Container";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const words = ["Designed", "Trusted", "Built"];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        src={heroVideo}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
      />

      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />

      <div className="relative z-10 flex h-full items-center">
        <Container>
          <div className=" text-white">
            <p className="text-sm tracking-widest text-white/70">
              ALWAYS RELIABLE
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              <span className="relative flex h-[80px] items-center overflow-hidden text-primary">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>

              <span className="block">For Modern Nepalese Homes</span>
            </h1>

            <p className="mt-6 text-base text-white/70 md:text-lg">
              Premium kitchen and home solutions built for everyday living.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="primary">Explore Products</Button>

              <Button
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10"
              >
                Discover More
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
