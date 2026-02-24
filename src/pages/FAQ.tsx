import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero-coffee.jpg";
import interiorImg from "@/assets/interior.jpg";

const faqCategories = [
  {
    title: "General",
    faqs: [
      { q: "What are your opening hours?", a: "We're open daily from 7 AM to 11 PM — 365 days a year. Whether you need an early morning pick-me-up or a late night espresso, we've got you covered." },
      { q: "Where is Bakah Coffee located?", a: "We're located at 28J7+R9G, Mogadishu, Somalia. You can easily find us on Google Maps. We're situated in a convenient location with parking available nearby." },
      { q: "Do you offer takeaway?", a: "Yes! All our drinks and food items are available for takeaway in eco-friendly cups and packaging. We also offer a loyalty stamp card for takeaway customers." },
      { q: "Do you have Wi-Fi?", a: "Absolutely. Free high-speed Wi-Fi is available for all our customers. The password is displayed at the counter. Perfect for remote workers and students." },
    ],
  },
  {
    title: "Menu & Orders",
    faqs: [
      { q: "Can I customize my drink?", a: "Of course! Our baristas are happy to adjust sweetness levels, milk types, and flavor shots. Just let us know your preferences and we'll make it perfect for you." },
      { q: "Do you offer dairy-free milk options?", a: "Yes, we offer oat milk, almond milk, and coconut milk as alternatives. There's a small additional charge for specialty milks." },
      { q: "Do you serve food?", a: "We have a selection of freshly baked pastries, croissants, muffins, and light bites. Our pastry selection changes daily to ensure freshness." },
      { q: "Can I place a large order for an event?", a: "Absolutely! We handle catering orders for meetings, events, and celebrations. Contact us at least 24 hours in advance so we can prepare everything fresh." },
    ],
  },
  {
    title: "Events & Private Bookings",
    faqs: [
      { q: "Can I host an event at Bakah Coffee?", a: "Yes, we accommodate private events and group bookings. Our space can host up to 40 guests for private functions. Call us at 614113695 to discuss your needs." },
      { q: "Do you offer coffee tasting sessions?", a: "Yes! We run monthly coffee tasting sessions where you can sample different origins and learn about flavor profiles from our expert team." },
      { q: "Is the space available for co-working?", a: "Our café is very popular with remote workers. We have comfortable seating, power outlets at every table, and reliable Wi-Fi. Consider it your second office." },
    ],
  },
  {
    title: "Payment & Policies",
    faqs: [
      { q: "What payment methods do you accept?", a: "We accept cash, mobile money (EVC Plus, Zaad), and major card payments including Visa and Mastercard." },
      { q: "Do you have a loyalty program?", a: "Yes! Ask about our stamp card — buy 9 drinks and get your 10th free. We reward our regulars." },
      { q: "Is there a minimum order?", a: "No minimum order required. Whether you want a single espresso or a full spread for your team, you're welcome." },
    ],
  },
];

const FAQ = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="FAQ" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-espresso/70" />
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-3"
        >
          Need Help?
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display text-4xl md:text-6xl font-bold text-cream"
        >
          Frequently Asked Questions
        </motion.h1>
      </div>
    </section>

    {/* FAQ Categories */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        {faqCategories.map((category, ci) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.1, duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-gold rounded-full" />
              {category.title}
            </h2>
            <Accordion type="single" collapsible className="space-y-3">
              {category.faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`${category.title}-${i}`}
                  className="bg-card border border-border rounded-xl px-6 hover:border-gold/20 transition-colors"
                >
                  <AccordionTrigger className="font-display text-foreground hover:text-gold transition-colors text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Contact Cards */}
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Get in Touch</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Still Have Questions?</h2>
          <p className="text-muted-foreground mt-3">We'd love to hear from you. Reach out through any of these channels.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { icon: Phone, title: "Call Us", detail: "614113695", sub: "Available during opening hours" },
            { icon: MapPin, title: "Visit Us", detail: "28J7+R9G, Mogadishu", sub: "Open 7 AM – 11 PM daily" },
            { icon: MessageCircle, title: "Message Us", detail: "WhatsApp Available", sub: "Quick responses guaranteed" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-8 bg-card border border-border rounded-xl text-center group hover:shadow-xl hover:border-gold/20 transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                <item.icon size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-foreground font-medium text-sm">{item.detail}</p>
              <p className="text-muted-foreground text-xs mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Map / Location CTA */}
    <section className="py-24 bg-espresso text-cream">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Location</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Come Say Hello</h2>
            <p className="text-cream/60 leading-relaxed mb-8">
              We're located in the heart of Mogadishu, easily accessible and with a warm welcome waiting for you.
              Whether it's your first visit or your hundredth, you'll always feel at home at Bakah Coffee.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">28J7+R9G, Mogadishu</p>
                  <p className="text-cream/50 text-sm">Somalia</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-gold shrink-0" />
                <div>
                  <p className="font-semibold">7 AM – 11 PM</p>
                  <p className="text-cream/50 text-sm">Open every day</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-gold shrink-0" />
                <div>
                  <p className="font-semibold">614113695</p>
                  <p className="text-cream/50 text-sm">Call or WhatsApp</p>
                </div>
              </div>
            </div>
            <a
              href="tel:614113695"
              className="inline-flex items-center gap-2 bg-gold text-espresso font-semibold px-8 py-4 rounded-full hover:bg-gold/90 transition-all"
            >
              Get Directions
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-xl overflow-hidden shadow-2xl"
          >
            <img src={interiorImg} alt="Bakah Coffee" className="w-full h-96 object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  </Layout>
);

export default FAQ;
