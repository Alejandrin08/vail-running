import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import brandNike from "@/assets/brand-nike.png";
import brandAdidas from "@/assets/brand-adidas.png";
import brandPuma from "@/assets/brand-puma.png";
import brandNewbalance from "@/assets/brand-newbalance.png";
import brandReebok from "@/assets/brand-reebok.png";
import brandAsics from "@/assets/brand-asics.png";

const brands = [
  { id: "nike", name: "Nike", tagline: "Just Do It", image: brandNike, color: "from-orange-500 to-red-600" },
  { id: "adidas", name: "Adidas", tagline: "Impossible Is Nothing", image: brandAdidas, color: "from-blue-500 to-indigo-600" },
  { id: "puma", name: "Puma", tagline: "Forever Faster", image: brandPuma, color: "from-green-500 to-emerald-600" },
  { id: "newbalance", name: "New Balance", tagline: "Fearlessly Independent", image: brandNewbalance, color: "from-red-500 to-pink-600" },
  { id: "reebok", name: "Reebok", tagline: "Be More Human", image: brandReebok, color: "from-purple-500 to-violet-600" },
  { id: "asics", name: "Asics", tagline: "Sound Mind, Sound Body", image: brandAsics, color: "from-cyan-500 to-blue-600" },
];

const BrandsSection = () => {
  return (
    <section className="py-24 bg-foreground overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            SHOP BY BRAND
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-background mb-4">TOP BRANDS</h2>
          <p className="text-lg text-background/70 max-w-2xl mx-auto">
            Explore our curated collection from the world's leading athletic brands.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {brands.map((brand, index) => (
                <CarouselItem key={brand.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={`/brand/${brand.id}`}>
                      <div className="group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer">
                        <img src={brand.image} alt={brand.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className={`absolute inset-0 bg-gradient-to-t ${brand.color} opacity-60 group-hover:opacity-70 transition-opacity duration-300`} />
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                          <h3 className="font-display text-4xl md:text-5xl text-white mb-2">{brand.name}</h3>
                          <p className="text-white/80 text-lg mb-4">{brand.tagline}</p>
                          <div className="flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all duration-300">
                            <span>Shop Now</span>
                            <span>→</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 border-4 border-white/0 group-hover:border-white/30 rounded-3xl transition-all duration-300" />
                      </div>
                    </Link>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="relative inset-0 translate-x-0 translate-y-0 bg-background/20 border-background/30 text-background hover:bg-background hover:text-foreground" />
              <CarouselNext className="relative inset-0 translate-x-0 translate-y-0 bg-background/20 border-background/30 text-background hover:bg-background hover:text-foreground" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandsSection;
