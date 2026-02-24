import { Link } from "react-router-dom";
import { MapPin, Phone, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-espresso text-cream/80">
    <div className="container mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-display text-2xl font-bold text-cream mb-4">
            BAKAH <span className="text-gold">COFFEE</span>
          </h3>
          <p className="text-sm leading-relaxed text-cream/60">
            Crafting exceptional coffee experiences in the heart of Mogadishu since day one.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-cream mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["Home", "About", "Shop", "Blog", "FAQ"].map((l) => (
              <Link
                key={l}
                to={l === "Home" ? "/" : `/${l.toLowerCase()}`}
                className="text-sm text-cream/60 hover:text-gold transition-colors"
              >
                {l}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold text-cream mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>28J7+R9G, Mogadishu</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-gold shrink-0" />
              <span>614113695</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-gold shrink-0" />
              <span>7 AM – 11 PM Daily</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-rich-brown mt-12 pt-8 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Bakah Coffee. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
