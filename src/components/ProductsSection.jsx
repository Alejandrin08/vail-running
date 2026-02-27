import { motion } from "framer-motion";
import { Heart, Star, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

import shoe1 from "@/assets/shoe-1.png";
import shoe2 from "@/assets/shoe-2.png";
import shoe3 from "@/assets/shoe-3.png";
import shoe4 from "@/assets/shoe-4.png";

const products = [
  {
    id: 1,
    name: "Thunder Bolt X",
    category: "Running",
    price: 189,
    originalPrice: 229,
    rating: 4.9,
    reviews: 234,
    image: shoe1,
    badge: "Best Seller",
    badgeColor: "bg-secondary text-secondary-foreground",
  },
  {
    id: 2,
    name: "Blaze Runner Pro",
    category: "Performance",
    price: 249,
    rating: 4.8,
    reviews: 156,
    image: shoe2,
    badge: "New",
    badgeColor: "bg-primary text-primary-foreground",
  },
  {
    id: 3,
    name: "Court Master Elite",
    category: "Tennis",
    price: 179,
    rating: 4.7,
    reviews: 89,
    image: shoe3,
    badge: null,
    badgeColor: "",
  },
  {
    id: 4,
    name: "Stealth Pro Max",
    category: "Lifestyle",
    price: 159,
    originalPrice: 199,
    rating: 4.9,
    reviews: 312,
    image: shoe4,
    badge: "Sale",
    badgeColor: "bg-accent text-accent-foreground",
  },
];

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative rounded-xl overflow-hidden bg-card border border-border/40 shadow-sm group-hover:shadow-xl transition-all duration-500">
          {/* Image area with colored accent line */}
          <div className="relative bg-muted/50">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
            
            {product.badge && (
              <div className="absolute top-4 left-4 z-10">
                <span className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${product.badgeColor} shadow-sm`}>
                  {product.badge}
                </span>
              </div>
            )}

            <button className="absolute top-4 right-4 w-8 h-8 rounded-md bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-primary-foreground z-10 border border-border/30">
              <Heart className="h-3.5 w-3.5" />
            </button>

            <div className="aspect-square p-12 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain transition-all duration-500 group-hover:scale-[1.08] group-hover:-translate-y-2 drop-shadow-md"
              />
            </div>
          </div>

          {/* Info area */}
          <div className="p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-primary/80 uppercase tracking-[0.2em] border border-primary/20 px-2 py-0.5 rounded">{product.category}</span>
              <div className="flex-1" />
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-secondary text-secondary" />
                <span className="text-xs font-semibold text-foreground">{product.rating}</span>
                <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
              </div>
            </div>

            <h3 className="font-display text-lg text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
              {product.name}
            </h3>

            <div className="flex items-end justify-between pt-2 border-t border-border/40">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl text-foreground">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                )}
              </div>
              <div className="w-8 h-8 rounded-md bg-foreground text-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Running", "Performance", "Tennis", "Lifestyle"];

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 bg-background" id="new">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14"
        >
          <div>
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              Featured Collection
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-foreground">
              TRENDING NOW
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link to="/men">
            <Button variant="heroOutline" size="xl">
              View All Products
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
