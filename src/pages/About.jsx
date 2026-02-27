import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="container mx-auto px-4 mb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6"></span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mb-6">ABOUT <span className="text-primary">Vail Running</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
                Peak Performance Footwear was founded to provide quaility running and outdoor footwear to the high demand in the Colorado area. 
                The combination of quality Customer Service & Knowledge of the ever changing technology of performance footwear sets us apart.
                We provide customers with an elaborate selection of the best running footwear on the market, including brands like Newton, Altra, Inov8, and almost everything else.
            </p>
          </motion.div>
        </section>

        {/* Mission */}
        <section className="container mx-auto px-4 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">OUR MISSION</h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Vail Running, we're on a mission to empower athletes of all levels with footwear that combines cutting-edge technology with timeless style.
              </p>
              <p className="text-lg text-muted-foreground">
                From the tennis courts to the streets, our designs are crafted to inspire confidence and deliver unmatched comfort.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="aspect-square bg-muted rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-muted py-20 mb-20">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">OUR VALUES</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">The principles that guide everything we do.</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Innovation", description: "Constantly pushing boundaries to create the next generation of athletic footwear." },
                { title: "Quality", description: "Using only the finest materials and craftsmanship in every product we make." },
                { title: "Sustainability", description: "Committed to reducing our environmental impact through responsible practices." },
              ].map((value, index) => (
                <motion.div key={value.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-background p-8 rounded-2xl">
                  <h3 className="font-display text-2xl text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
