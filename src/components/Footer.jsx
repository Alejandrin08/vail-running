import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Youtube, CreditCard, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-3xl mb-4">Vail Running<span className="text-primary">.</span></h3>
            <p className="text-background/60 mb-6">Premium tennis shoes for athletes who demand the best. Performance meets style.</p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <a key={index} href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["New Arrivals", "Men's Collection", "Women's Collection"].map((link) => (
                <li key={link}><a href="#" className="text-background/60 hover:text-primary transition-colors">{link}</a></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h4 className="font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              {["FAQ", "Size Guide"].map((link) => (
                <li key={link}><a href="#" className="text-background/60 hover:text-primary transition-colors">{link}</a></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-0.5" /><span className="text-background/60">Edwards, Colorado,97 Main St E103, Edwards, CO 81632</span></li>
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /><span className="text-background/60">vailrunning@gmail.com</span></li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">Vail Running. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="text-background/60 text-sm mr-2">We Accept:</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-6 bg-background/10 rounded flex items-center justify-center">
                    <CreditCard className="h-4 w-4 text-background/40" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
