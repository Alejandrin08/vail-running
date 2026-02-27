import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, Heart, Truck, Shield, RotateCcw, Minus, Plus, ShoppingCart, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "@/context/CartContext";

import shoe1 from "@/assets/shoe-1.png";
import shoe2 from "@/assets/shoe-2.png";
import shoe3 from "@/assets/shoe-3.png";
import shoe4 from "@/assets/shoe-4.png";

const product = {
  id: 1,
  name: "Thunder Bolt X",
  category: "Running",
  price: 189,
  originalPrice: 229,
  rating: 4.9,
  reviews: 234,
  description: "Engineered for speed and comfort, the Thunder Bolt X features our revolutionary AirFlex technology that adapts to your every move. Perfect for both professional athletes and everyday runners.",
  sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
  images: [shoe1, shoe2, shoe3, shoe4],
  features: [
    "AirFlex cushioning technology",
    "Breathable mesh upper",
    "Non-slip rubber outsole",
    "Reinforced heel support",
  ],
};

const relatedProducts = [
  { id: 2, name: "Blaze Runner Pro", price: 249, image: shoe2, rating: 4.8, category: "Performance" },
  { id: 3, name: "Court Master Elite", price: 179, image: shoe3, rating: 4.7, category: "Tennis" },
  { id: 4, name: "Stealth Pro Max", price: 159, image: shoe4, rating: 4.9, category: "Lifestyle" },
  { id: 5, name: "Air Strike", price: 219, image: shoe1, rating: 4.6, category: "Running" },
];

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(
      { id: product.id, name: product.name, price: product.price, image: product.images[0] },
      selectedSize,
      quantity
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-24">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="aspect-square bg-muted rounded-3xl overflow-hidden relative">
                <motion.img
                  key={activeImage}
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`aspect-square bg-muted rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === index ? "border-primary" : "border-transparent"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-contain p-2" />
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                <h1 className="font-display text-4xl md:text-5xl text-foreground mb-4">{product.name}</h1>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-secondary text-secondary" : "text-muted"}`} />
                    ))}
                  </div>
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-display text-4xl text-foreground">${product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                      <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-semibold">
                        Save ${product.originalPrice - product.price}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-foreground">Select Size</span>
                  <button className="text-sm text-primary hover:underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-xl font-medium transition-all ${
                        selectedSize === size
                          ? "bg-foreground text-background"
                          : "bg-muted text-foreground hover:bg-muted/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <span className="font-semibold text-foreground block mb-4">Quantity</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-xl overflow-hidden">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-muted transition-colors">
                      <Minus className="h-5 w-5" />
                    </button>
                    <span className="px-6 font-semibold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-muted transition-colors">
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  variant="default"
                  size="xl"
                  className="flex-1 gap-2"
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {selectedSize ? "Add to Cart" : "Select a Size"}
                </Button>
                <Button variant="outline" size="xl" className="px-6">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* Features icons */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center">
                  <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm text-muted-foreground">Free Shipping</span>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm text-muted-foreground">2 Year Warranty</span>
                </div>
                <div className="text-center">
                  <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <span className="text-sm text-muted-foreground">Easy Returns</span>
                </div>
              </div>

              {/* Product Features */}
              <div className="bg-muted rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* You May Also Like */}
          <section>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-end justify-between mb-12"
            >
              <div>
                <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                  Recommendations
                </span>
                <h2 className="font-display text-3xl md:text-5xl text-foreground">
                  YOU MAY ALSO LIKE
                </h2>
              </div>
              <Link to="/men" className="hidden md:block text-sm font-semibold text-primary hover:underline">
                View All →
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {relatedProducts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/product/${item.id}`} className="block">
                    <div className="relative rounded-xl overflow-hidden bg-card border border-border/40 shadow-sm group-hover:shadow-xl transition-all duration-500">
                      <div className="relative bg-muted/50">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
                        <div className="aspect-square p-8 flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain transition-all duration-500 group-hover:scale-[1.08] group-hover:-translate-y-2 drop-shadow-md"
                          />
                        </div>
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-primary/80 uppercase tracking-[0.2em] border border-primary/20 px-2 py-0.5 rounded">{item.category}</span>
                          <div className="flex-1" />
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-secondary text-secondary" />
                            <span className="text-xs font-semibold">{item.rating}</span>
                          </div>
                        </div>
                        <h3 className="font-display text-base text-foreground tracking-tight truncate group-hover:text-primary transition-colors duration-300">
                          {item.name}
                        </h3>
                        <div className="flex items-end justify-between pt-2 border-t border-border/40">
                          <span className="font-display text-xl">${item.price}</span>
                          <div className="w-7 h-7 rounded-md bg-foreground text-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
