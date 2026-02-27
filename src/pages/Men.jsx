import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Heart, Star, ArrowUpRight, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

import shoe1 from "@/assets/shoe-1.png";
import shoe2 from "@/assets/shoe-2.png";
import shoe3 from "@/assets/shoe-3.png";
import shoe4 from "@/assets/shoe-4.png";

const products = [
  { id: 1, name: "Thunder Bolt X", category: "Running", price: 189, originalPrice: 229, rating: 4.9, reviews: 234, image: shoe1, badge: "Best Seller", badgeColor: "bg-secondary text-secondary-foreground" },
  { id: 2, name: "Blaze Runner Pro", category: "Performance", price: 249, rating: 4.8, reviews: 156, image: shoe2, badge: "New", badgeColor: "bg-primary text-primary-foreground" },
  { id: 3, name: "Court Master Elite", category: "Tennis", price: 179, rating: 4.7, reviews: 89, image: shoe3, badge: null, badgeColor: "" },
  { id: 4, name: "Stealth Pro Max", category: "Lifestyle", price: 159, originalPrice: 199, rating: 4.9, reviews: 312, image: shoe4, badge: "Sale", badgeColor: "bg-accent text-accent-foreground" },
  { id: 5, name: "Air Strike", category: "Running", price: 219, rating: 4.6, reviews: 178, image: shoe1, badge: null, badgeColor: "" },
  { id: 6, name: "Speed Force", category: "Performance", price: 199, originalPrice: 249, rating: 4.8, reviews: 203, image: shoe2, badge: "Sale", badgeColor: "bg-accent text-accent-foreground" },
];

const ProductCard = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative rounded-xl overflow-hidden bg-card border border-border/40 shadow-sm group-hover:shadow-xl transition-all duration-500">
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
              <img src={product.image} alt={product.name} className="w-full h-full object-contain transition-all duration-500 group-hover:scale-[1.08] group-hover:-translate-y-2 drop-shadow-md" />
            </div>
          </div>
          <div className="p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-primary/80 uppercase tracking-[0.2em] border border-primary/20 px-2 py-0.5 rounded">{product.category}</span>
              <div className="flex-1" />
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-secondary text-secondary" />
                <span className="text-xs font-semibold text-foreground">{product.rating}</span>
              </div>
            </div>
            <h3 className="font-display text-lg text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">{product.name}</h3>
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

const Men = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Running", "Performance", "Tennis", "Lifestyle"];

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              Men's Collection
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mb-4">
              MEN'S COLLECTION
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Discover our premium selection of men's tennis shoes. Performance meets style.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-10"
          >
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
            <Button variant="outline" size="sm" className="gap-2">
              Sort by: Popular
              <ChevronDown className="h-4 w-4" />
            </Button>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Button variant="heroOutline" size="xl">
              Load More Products
            </Button>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Men;
