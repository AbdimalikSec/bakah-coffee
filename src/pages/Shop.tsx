import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import latteImg from "@/assets/shop-latte.jpg";
import espressoImg from "@/assets/shop-espresso.jpg";
import cappuccinoImg from "@/assets/shop-cappuccino.jpg";
import coldbrewImg from "@/assets/shop-coldbrew.jpg";
import pastryImg from "@/assets/pastries.jpg";
import heroImg from "@/assets/hero-coffee.jpg";
import { Coffee, IceCreamCone, Croissant } from "lucide-react";

const hotDrinks = [
  { img: latteImg, name: "Classic Latte", price: "$4.50", desc: "Smooth espresso with silky steamed milk and a touch of foam" },
  { img: espressoImg, name: "Rich Espresso", price: "$3.00", desc: "Bold, concentrated perfection in every sip" },
  { img: cappuccinoImg, name: "Cappuccino", price: "$4.00", desc: "Equal parts espresso, steamed milk & velvety foam" },
  { img: latteImg, name: "Caramel Macchiato", price: "$5.50", desc: "Layered espresso with vanilla syrup and caramel drizzle" },
  { img: espressoImg, name: "Americano", price: "$3.50", desc: "Espresso diluted with hot water for a smooth, long drink" },
  { img: cappuccinoImg, name: "Mocha", price: "$5.00", desc: "Rich chocolate meets bold espresso with steamed milk" },
];

const coldDrinks = [
  { img: coldbrewImg, name: "Cold Brew", price: "$5.00", desc: "Slow-steeped 16 hours for a smooth, refreshing finish" },
  { img: coldbrewImg, name: "Iced Latte", price: "$5.00", desc: "Espresso poured over ice with cold milk" },
  { img: coldbrewImg, name: "Frappuccino", price: "$6.00", desc: "Blended iced coffee with cream and your choice of flavor" },
  { img: coldbrewImg, name: "Iced Mocha", price: "$5.50", desc: "Chocolate espresso over ice — indulgent and refreshing" },
];

const pastries = [
  { img: pastryImg, name: "Butter Croissant", price: "$3.00", desc: "Flaky, golden, baked fresh every morning" },
  { img: pastryImg, name: "Chocolate Muffin", price: "$3.50", desc: "Rich chocolate chip muffin with a soft center" },
  { img: pastryImg, name: "Cinnamon Roll", price: "$4.00", desc: "Warm, gooey cinnamon swirl with cream cheese glaze" },
  { img: pastryImg, name: "Almond Danish", price: "$3.50", desc: "Flaky pastry filled with almond cream and topped with sliced almonds" },
];

const MenuSection = ({ title, icon: Icon, items }: { title: string; icon: any; items: typeof hotDrinks }) => (
  <div className="mb-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-8"
    >
      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
        <Icon size={22} className="text-gold" />
      </div>
      <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
    </motion.div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, i) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
          className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-xl hover:border-gold/20 transition-all duration-300"
        >
          <div className="aspect-square overflow-hidden">
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-base font-semibold text-foreground">{item.name}</h3>
              <span className="text-gold font-bold text-lg">{item.price}</span>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const Shop = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Shop" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-espresso/70" />
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-3"
        >
          Our Menu
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display text-4xl md:text-6xl font-bold text-cream"
        >
          The Shop
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-cream/60 mt-4 max-w-lg mx-auto"
        >
          Handcrafted beverages and freshly baked treats, made with love every day.
        </motion.p>
      </div>
    </section>

    {/* Menu */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <MenuSection title="Hot Drinks" icon={Coffee} items={hotDrinks} />
        <MenuSection title="Cold Drinks" icon={IceCreamCone} items={coldDrinks} />
        <MenuSection title="Pastries & Treats" icon={Croissant} items={pastries} />
      </div>
    </section>

    {/* Special Note */}
    <section className="py-16 bg-espresso text-cream text-center">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Custom Orders</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Want Something Special?</h2>
          <p className="text-cream/60 max-w-lg mx-auto mb-6">
            Our baristas love creating custom drinks. Tell us your flavor preferences, and we'll craft something just for you.
          </p>
          <a
            href="tel:614113695"
            className="inline-flex items-center gap-2 bg-gold text-espresso font-semibold px-8 py-4 rounded-full hover:bg-gold/90 transition-all"
          >
            Call to Order: 614113695
          </a>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Shop;
