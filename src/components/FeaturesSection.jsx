import { motion } from "framer-motion";
import { Truck, Shield, RefreshCw, Headphones } from "lucide-react";

const features = [
  { icon: Truck, title: "Free Shipping", description: "Free shipping on orders over $150" },
  { icon: Shield, title: "Secure Payment", description: "100% secure payment guaranteed" },
  { icon: RefreshCw, title: "Easy Returns", description: "30-day hassle-free returns" },
  { icon: Headphones, title: "24/7 Support", description: "Dedicated customer support team" },
];

const FeaturesSection = () => {
  return (
    <section className="py-16 bg-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row"
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-background mb-1">{feature.title}</h3>
                <p className="text-sm text-background/60">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
