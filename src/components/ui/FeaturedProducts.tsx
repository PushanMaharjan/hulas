import { ArrowLeft, ArrowRight } from "lucide-react";
import aa from "../../assets/aa.avif";
import ab from "../../assets/ab.avif";
import ac from "../../assets/ac.avif";
import ad from "../../assets/ad.avif";
import ae from "../../assets/ae.avif";
import af from "../../assets/af.avif";

import Container from "../common/Container";
import { motion } from "framer-motion";
import ProductCard from "../common/ProductCard";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";

const products = [
  { name: "Smart Refrigerator", brand: "Samsung", image: aa },
  { name: "Front Load Washer", brand: "LG", image: ab },
  { name: "Microwave Oven", brand: "Panasonic", image: ac },
  { name: "Smart Refrigerator", brand: "Samsung", image: ad },
  { name: "Front Load Washer", brand: "LG", image: ae },
  { name: "Microwave Oven", brand: "Panasonic", image: af },
];

export default function FeaturedProducts() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setScrollSnaps(emblaApi.scrollSnapList());
    });

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="w-full py-12 sm:py-24 md:py-32">
      <Container>
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.p className="text-sm font-medium tracking-widest text-tertiarytext">
            PREMIUM PRODUCTS
          </motion.p>

          <motion.h2 className="mt-3 text-3xl font-semibold text-primarytext md:text-5xl">
            Designed for Modern Living
          </motion.h2>
        </motion.div>

        <div ref={emblaRef} className="overflow-hidden pb-[20px]">
          <div className="flex">
            {products.map((product, index) => (
              <motion.div
                key={`${product.name}-${index}`}
                className="min-w-full md:min-w-1/2 xl:min-w-1/4"
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.25 },
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-12 flex items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary text-primary hover:bg-primary hover:text-white"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="flex gap-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === selectedIndex ? "w-8 bg-primary" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => emblaApi?.scrollNext()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary text-primary hover:bg-primary hover:text-white"
          >
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </Container>
    </section>
  );
}
