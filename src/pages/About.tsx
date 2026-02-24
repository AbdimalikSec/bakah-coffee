import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import aboutImg from "@/assets/about-coffee.jpg";
import interiorImg from "@/assets/interior.jpg";
import roastingImg from "@/assets/roasting.jpg";
import baristaImg from "@/assets/barista.jpg";
import coffeeFarmImg from "@/assets/coffee-farm.jpg";
import heroImg from "@/assets/hero-coffee.jpg";
import { Coffee, Heart, Leaf, Users, Award, Globe } from "lucide-react";

const About = () => (
  <Layout>
    {/* Hero Banner */}
    <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Bakah Coffee" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-espresso/70" />
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-3"
        >
          Our Story
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display text-4xl md:text-6xl font-bold text-cream"
        >
          About Bakah Coffee
        </motion.h1>
      </div>
    </section>

    {/* Story */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">How It Started</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              The Heart of Bakah Coffee
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Born in the vibrant streets of Mogadishu, Bakah Coffee was founded with a singular vision:
                to bring world-class coffee culture to our beloved city while honoring the rich tradition
                of Somali hospitality.
              </p>
              <p>
                Every bean we source is carefully selected from premium growing regions. Our expert roasters
                and baristas transform these beans into extraordinary cups of coffee that delight and inspire.
              </p>
              <p>
                At Bakah Coffee, we believe that a great cup of coffee has the power to bring people together,
                spark conversations, and create lasting memories. From our first cup at 7 AM to our last pour
                at 11 PM, we pour love into everything we do.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-xl overflow-hidden shadow-2xl"
          >
            <img src={aboutImg} alt="Bakah Coffee beans" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Mission */}
    <section className="py-24 bg-espresso text-cream">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 rounded-xl overflow-hidden shadow-2xl"
          >
            <img src={interiorImg} alt="Bakah Coffee interior" className="w-full h-96 object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Mission</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              More Than Just Coffee
            </h2>
            <div className="space-y-4 text-cream/70 leading-relaxed">
              <p>
                Our mission extends beyond serving great coffee. We aim to be a pillar of community — a space where
                ideas are born, friendships flourish, and the art of conversation thrives over a perfectly brewed cup.
              </p>
              <p>
                We invest in our people, our farmers, and our city. Every decision we make is guided by our
                commitment to quality, sustainability, and the betterment of our community.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">What Drives Us</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Our Core Values</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: "Passion", desc: "Coffee isn't just what we do — it's who we are. Every cup reflects our deep love for the craft." },
            { icon: Users, title: "Community", desc: "We're more than a café. We're a gathering place for Mogadishu's dreamers, thinkers, and doers." },
            { icon: Leaf, title: "Sustainability", desc: "Ethically sourced beans, eco-friendly practices, and fair partnerships with farmers worldwide." },
            { icon: Award, title: "Excellence", desc: "We never settle for good enough. We chase perfection in every bean, every roast, every pour." },
            { icon: Globe, title: "Culture", desc: "Bridging global coffee culture with the warmth and hospitality that Mogadishu is known for." },
            { icon: Coffee, title: "Innovation", desc: "From traditional brews to creative seasonal drinks, we're always exploring new flavors and methods." },
          ].map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="p-8 bg-card border border-border rounded-xl text-center group hover:shadow-xl hover:border-gold/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                <v.icon size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Team / Craft */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Behind the Bar</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Our Craft</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { img: coffeeFarmImg, title: "The Source", desc: "We partner with farms across East Africa to find the most exceptional beans." },
            { img: roastingImg, title: "The Roast", desc: "Small-batch roasting ensures every bean reaches its full flavor potential." },
            { img: baristaImg, title: "The Pour", desc: "Our baristas bring years of expertise to every cup they craft." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group rounded-xl overflow-hidden bg-card border border-border"
            >
              <div className="h-64 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-24 bg-espresso text-cream">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Journey</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">Milestones</h2>
        </motion.div>
        <div className="space-y-8">
          {[
            { year: "2020", title: "The Dream Begins", desc: "Bakah Coffee was conceived as a vision to transform Mogadishu's coffee scene." },
            { year: "2021", title: "Doors Open", desc: "We opened our flagship location and welcomed our first customers." },
            { year: "2023", title: "1,000 Customers", desc: "We hit our first thousand loyal regulars — and the community kept growing." },
            { year: "2025", title: "Award-Winning", desc: "Recognized as one of the top cafés in Mogadishu for quality and experience." },
          ].map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex gap-6 items-start"
            >
              <span className="font-display text-3xl font-bold text-gold shrink-0 w-20">{item.year}</span>
              <div className="border-l-2 border-gold/30 pl-6">
                <h3 className="font-display text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-cream/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
