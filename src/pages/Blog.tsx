import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import aboutImg from "@/assets/about-coffee.jpg";
import latteImg from "@/assets/shop-latte.jpg";
import espressoImg from "@/assets/shop-espresso.jpg";
import roastingImg from "@/assets/roasting.jpg";
import baristaImg from "@/assets/barista.jpg";
import coffeeFarmImg from "@/assets/coffee-farm.jpg";
import heroImg from "@/assets/hero-coffee.jpg";
import { ArrowRight, Clock } from "lucide-react";

const featuredPost = {
  img: coffeeFarmImg,
  title: "From Farm to Cup: The Journey of Bakah Coffee Beans",
  date: "Feb 20, 2026",
  category: "Origins",
  excerpt: "Follow the incredible journey our beans take — from sun-drenched farms in East Africa to the perfect pour in your cup at Bakah Coffee. We visit the farms, meet the farmers, and ensure every step meets our exacting standards.",
  readTime: "6 min read",
};

const posts = [
  {
    img: aboutImg,
    title: "The Art of Pour Over Coffee",
    date: "Feb 15, 2026",
    category: "Brewing",
    excerpt: "Discover the meditative process behind the perfect pour over and why it produces one of the cleanest cups of coffee you'll ever taste.",
    readTime: "4 min read",
  },
  {
    img: latteImg,
    title: "Why Latte Art Matters",
    date: "Feb 8, 2026",
    category: "Craft",
    excerpt: "Latte art is more than decoration — it's a sign of properly textured milk and a well-pulled shot. Here's what to look for.",
    readTime: "3 min read",
  },
  {
    img: espressoImg,
    title: "Espresso: A Brief History",
    date: "Jan 28, 2026",
    category: "History",
    excerpt: "From 19th century Italy to modern Mogadishu, trace the fascinating journey of the world's most concentrated coffee drink.",
    readTime: "5 min read",
  },
  {
    img: roastingImg,
    title: "Understanding Roast Levels",
    date: "Jan 15, 2026",
    category: "Education",
    excerpt: "Light, medium, dark — what do roast levels actually mean for flavor? We break it down in simple terms.",
    readTime: "4 min read",
  },
  {
    img: baristaImg,
    title: "A Day in the Life of a Bakah Barista",
    date: "Jan 5, 2026",
    category: "Team",
    excerpt: "Go behind the bar and see what it takes to be a Bakah Coffee barista — from opening rituals to the last latte of the night.",
    readTime: "5 min read",
  },
  {
    img: coffeeFarmImg,
    title: "Coffee & Community in Mogadishu",
    date: "Dec 20, 2025",
    category: "Culture",
    excerpt: "How coffee culture is evolving in Somalia's capital, and the role Bakah Coffee plays in bringing people together.",
    readTime: "6 min read",
  },
];

const Blog = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Blog" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-espresso/70" />
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-3"
        >
          Stories & Tips
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display text-4xl md:text-6xl font-bold text-cream"
        >
          The Blog
        </motion.h1>
      </div>
    </section>

    {/* Featured Post */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Featured</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-card border border-border rounded-xl overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
            <div className="h-64 lg:h-auto overflow-hidden">
              <img
                src={featuredPost.img}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-gold/10 text-gold text-xs font-bold px-3 py-1 rounded-full">{featuredPost.category}</span>
                <span className="text-muted-foreground text-xs flex items-center gap-1"><Clock size={12} /> {featuredPost.readTime}</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-gold transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{featuredPost.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">{featuredPost.date}</span>
                <span className="inline-flex items-center gap-1 text-gold font-semibold text-sm">Read More <ArrowRight size={14} /></span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* All Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="font-display text-2xl font-bold text-foreground">Latest Articles</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-xl hover:border-gold/20 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-gold text-espresso text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-muted-foreground text-xs">{post.date}</span>
                  <span className="text-muted-foreground text-xs flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-3 group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    {/* Newsletter */}
    <section className="py-20 bg-espresso text-cream">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Never Miss a Post</p>
          <h2 className="font-display text-3xl font-bold mb-4">Subscribe to Our Blog</h2>
          <p className="text-cream/60 mb-8 max-w-md mx-auto">Get brewing tips, origin stories, and exclusive content delivered straight to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-full bg-rich-brown border border-rich-brown text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold"
            />
            <button className="bg-gold text-espresso font-semibold px-8 py-3 rounded-full hover:bg-gold/90 transition-all">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Blog;
