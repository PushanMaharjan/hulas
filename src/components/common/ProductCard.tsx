import { motion } from "framer-motion";

type ProductCardProps = {
  product: any;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      className="group flex h-full flex-col border-r border-border/80 px-8"
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
    >
      <div className="flex h-72 items-center justify-center overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="max-h-56 w-auto object-contain"
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        />
      </div>

      <div className="flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-wider text-tertiarytext">
          {product.brand}
        </p>

        <h3 className="mt-3 text-2xl font-medium leading-tight text-primarytext">
          {product.name}
        </h3>

        <p className="mt-6 text-base leading-8 text-secondarytext">
          Designed for modern homes with intelligent technology, reliable
          performance, and premium craftsmanship built to last.
        </p>

        <div className="mt-auto pt-10">
          <button className="w-full rounded-full bg-primary px-6 py-4 text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90">
            Explore Product
          </button>
        </div>
      </div>
    </motion.div>
  );
}
