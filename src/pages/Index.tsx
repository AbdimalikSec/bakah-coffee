import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { ArrowRight, Coffee, Star, Clock, MapPin, Phone, Users, Award, Leaf, Heart } from "lucide-react";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-coffee.jpg";
import latteImg from "@/assets/shop-latte.jpg";
import espressoImg from "@/assets/shop-espresso.jpg";
import cappuccinoImg from "@/assets/shop-cappuccino.jpg";
import coldbrewImg from "@/assets/shop-coldbrew.jpg";
import interiorImg from "@/assets/interior.jpg";
import roastingImg from "@/assets/roasting.jpg";
import baristaImg from "@/assets/barista.jpg";
import coffeeFarmImg from "@/assets/coffee-farm.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

const Index = () => {
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <Layout>
      {/* Hero */}
      <section ref={parallaxRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y }}>
          <img src={heroImage} alt="Bakah Coffee interior" className="w-full h-full object-cover scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/60 to-espresso/90" />
        </motion.div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block border border-gold/30 rounded-full px-6 py-2 mb-6"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase">Est. Mogadishu</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl md:text-8xl font-bold text-cream mb-6 leading-[0.9]"
          >
            Bakah <span className="italic font-normal text-gold">Coffee</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-cream/70 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed"
          >
            Experience the finest artisan coffee in Mogadishu. Every cup tells a story of passion, craftsmanship, and perfection.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gold text-espresso font-semibold px-8 py-4 rounded-full hover:bg-gold/90 transition-all hover:scale-105"
            >
              Explore Menu <ArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-cream/30 text-cream font-semibold px-8 py-4 rounded-full hover:bg-cream/10 transition-all"
            >
              Our Story
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ArrowRight size={20} className="rotate-90" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "5,000+", label: "Happy Customers" },
              { num: "20+", label: "Coffee Varieties" },
              { num: "16hrs", label: "Open Daily" },
              { num: "100%", label: "Arabica Beans" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-gold">{stat.num}</p>
                <p className="text-primary-foreground/70 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Why Choose Us</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">The Bakah Difference</h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Coffee, title: "Premium Beans", desc: "Hand-selected beans sourced from the finest coffee regions of Ethiopia, Kenya, and beyond." },
              { icon: Star, title: "Expert Baristas", desc: "Our skilled team has years of training and a genuine passion for the perfect pour." },
              { icon: Clock, title: "Open All Day", desc: "From early morning risers to night owls — we're here 7 AM to 11 PM, every single day." },
              { icon: Leaf, title: "Ethically Sourced", desc: "We partner directly with farmers to ensure fair wages and sustainable growing practices." },
              { icon: Award, title: "Award Winning", desc: "Recognized for excellence in coffee preparation and outstanding customer experience." },
              { icon: Heart, title: "Made with Love", desc: "Every cup is crafted with care. We treat each drink as a work of art." },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={fadeUp}
                className="text-center p-8 rounded-xl bg-card border border-border hover:shadow-xl hover:border-gold/20 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
                  <f.icon size={28} className="text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-espresso text-cream overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">From Bean to Cup</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold">Our Process</h2>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {[
                { step: "01", title: "Sourcing", desc: "We travel to the best coffee-growing regions to hand-pick the finest green beans from trusted farmers." },
                { step: "02", title: "Roasting", desc: "Our master roaster brings out the unique flavor profile of each origin with precision and care." },
                { step: "03", title: "Brewing", desc: "Expert baristas use state-of-the-art equipment to extract every note of flavor from our freshly roasted beans." },
                { step: "04", title: "Serving", desc: "Every cup is served with a smile in our warm, inviting space — or prepared fresh for takeaway." },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="flex gap-6"
                >
                  <span className="font-display text-4xl font-bold text-gold/30">{item.step}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-1">{item.title}</h3>
                    <p className="text-cream/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <img src={coffeeFarmImg} alt="Coffee farm" className="rounded-xl w-full h-48 object-cover" />
              <img src={roastingImg} alt="Roasting" className="rounded-xl w-full h-48 object-cover mt-8" />
              <img src={baristaImg} alt="Barista" className="rounded-xl w-full h-48 object-cover" />
              <img src={interiorImg} alt="Interior" className="rounded-xl w-full h-48 object-cover mt-8" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Selection</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Popular Drinks</h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">Handcrafted beverages made with love — from classic espressos to creative seasonal specials.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { img: latteImg, name: "Classic Latte", price: "$4.50", tag: "Popular" },
              { img: espressoImg, name: "Rich Espresso", price: "$3.00", tag: "Classic" },
              { img: cappuccinoImg, name: "Cappuccino", price: "$4.00", tag: "Favorite" },
              { img: coldbrewImg, name: "Cold Brew", price: "$5.00", tag: "Refreshing" },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-gold text-espresso text-xs font-bold px-3 py-1 rounded-full">{item.tag}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.name}</h3>
                  <span className="text-gold font-bold text-xl">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-all"
            >
              View Full Menu <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">What People Say</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Customer Reviews</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Ahmed M.", text: "The best coffee in all of Mogadishu. The atmosphere is incredible and the baristas truly care about their craft. I come here every single morning.", rating: 5 },
              { name: "Fatima H.", text: "Bakah Coffee is my second home. The lattes are perfection and the pastries are always fresh. Such a warm and welcoming place.", rating: 5 },
              { name: "Omar A.", text: "Whether I need a quiet spot to work or a place to meet friends, Bakah never disappoints. The cold brew is absolutely unmatched.", rating: 5 },
            ].map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="p-8 rounded-xl bg-card border border-border relative"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed italic mb-6">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <Users size={18} className="text-gold" />
                  </div>
                  <span className="font-display font-semibold text-foreground">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-2 bg-espresso">
        <div className="flex gap-2 overflow-hidden">
          {[latteImg, roastingImg, interiorImg, baristaImg, espressoImg, cappuccinoImg].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-48 h-48 md:w-64 md:h-64"
            >
              <img src={img} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Stay Updated</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Join Our Coffee Family</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">Get the latest news, seasonal specials, and exclusive offers delivered to your inbox.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold"
              />
              <button className="bg-gold text-espresso font-semibold px-8 py-3 rounded-full hover:bg-gold/90 transition-all">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA / Location */}
      <section className="py-24 bg-espresso text-cream">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Find Us</p>
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">Visit Us Today</h2>
              <p className="text-cream/60 mb-8 leading-relaxed">
                Step into our warm, inviting space and discover why Bakah Coffee is Mogadishu's favorite café.
                Whether it's your morning ritual or an evening unwind, we're here for you.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-gold shrink-0" />
                  <span>28J7+R9G, Mogadishu</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-gold shrink-0" />
                  <span>614113695</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={20} className="text-gold shrink-0" />
                  <span>7 AM – 11 PM, Every Day</span>
                </div>
              </div>
              <a
                href="tel:614113695"
                className="inline-flex items-center gap-2 bg-gold text-espresso font-semibold px-8 py-4 rounded-full hover:bg-gold/90 transition-all"
              >
                Call Us Now <Phone size={16} />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-xl overflow-hidden shadow-2xl"
            >
              <img src={interiorImg} alt="Bakah Coffee interior" className="w-full h-80 object-cover" />
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
