import {
  Armchair,
  Cake,
  Clock,
  Coffee,
  ExternalLink,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

// ── Types ──────────────────────────────────────────────────────────────────
type MenuCategory = "Coffee" | "Food" | "Desserts";

interface MenuItem {
  name: string;
  description: string;
  price: number;
  emoji: string;
}

// ── Data ───────────────────────────────────────────────────────────────────
const menuItems: Record<MenuCategory, MenuItem[]> = {
  Coffee: [
    {
      name: "Espresso",
      description: "Bold single-origin shot, rich crema",
      price: 120,
      emoji: "☕",
    },
    {
      name: "Cappuccino",
      description: "Velvety steamed milk, perfect froth",
      price: 140,
      emoji: "☕",
    },
    {
      name: "Latte",
      description: "Silky microfoam with latte art",
      price: 150,
      emoji: "☕",
    },
  ],
  Food: [
    {
      name: "Pasta",
      description: "Al dente pasta in herb-tomato sauce",
      price: 280,
      emoji: "🍝",
    },
    {
      name: "Sandwich",
      description: "Grilled artisan bread, fresh fillings",
      price: 180,
      emoji: "🥪",
    },
    {
      name: "Pizza",
      description: "Stone-baked, thin-crust, loaded toppings",
      price: 320,
      emoji: "🍕",
    },
  ],
  Desserts: [
    {
      name: "Brownie",
      description: "Warm fudgy chocolate brownie slice",
      price: 120,
      emoji: "🍫",
    },
    {
      name: "Cake",
      description: "Daily-baked layered cream cake",
      price: 150,
      emoji: "🎂",
    },
  ],
};

const galleryImages = [
  {
    src: "/assets/generated/gallery-coffee.dim_600x600.jpg",
    alt: "Perfect latte art",
  },
  {
    src: "/assets/generated/gallery-food.dim_600x600.jpg",
    alt: "Gourmet food",
  },
  {
    src: "/assets/generated/gallery-interior.dim_600x400.jpg",
    alt: "Cozy cafe interior",
  },
  {
    src: "/assets/generated/gallery-dessert.dim_600x600.jpg",
    alt: "Beautiful desserts",
  },
  {
    src: "/assets/generated/gallery-barista.dim_600x400.jpg",
    alt: "Skilled barista",
  },
];

const whyChooseUs = [
  {
    icon: <Leaf className="w-7 h-7" />,
    title: "Fresh Ingredients",
    description:
      "Only the finest quality, locally-sourced ingredients in every dish and brew.",
  },
  {
    icon: <Armchair className="w-7 h-7" />,
    title: "Cozy Environment",
    description:
      "A relaxing, warm space designed for conversations, work, and unwinding.",
  },
  {
    icon: <Star className="w-7 h-7" />,
    title: "Great Taste",
    description:
      "Expertly crafted flavors that linger — and bring you back for more.",
  },
  {
    icon: <HeartHandshake className="w-7 h-7" />,
    title: "Friendly Service",
    description: "Warm hospitality that makes every guest feel right at home.",
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#contact" },
];

const categoryIcons: Record<MenuCategory, React.ReactElement> = {
  Coffee: <Coffee className="w-4 h-4" />,
  Food: <UtensilsCrossed className="w-4 h-4" />,
  Desserts: <Cake className="w-4 h-4" />,
};

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Coffee");
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const smoothScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const currentYear = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <div className="min-h-screen bg-cream font-body">
      {/* ── Header ───────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[oklch(0.97_0.016_88)] shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Wordmark */}
            <button
              type="button"
              onClick={() => smoothScroll("#home")}
              className="font-display text-2xl font-bold text-gold tracking-wide"
              data-ocid="nav.link"
            >
              Cafe Tesu
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-gold ${
                    scrolled ? "text-brown" : "text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => smoothScroll("#contact")}
                className="btn-gold px-5 py-2 rounded-full text-sm"
                data-ocid="nav.primary_button"
              >
                Book A Table
              </button>
            </nav>

            {/* Mobile hamburger */}
            <button
              type="button"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-brown" : "text-white"
              }`}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-[oklch(0.97_0.016_88)] border-t border-warm overflow-hidden"
            >
              <nav className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-brown font-medium py-2 hover:text-gold transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => smoothScroll("#contact")}
                  className="btn-gold px-5 py-2.5 rounded-full text-sm text-center mt-1"
                  data-ocid="nav.primary_button"
                >
                  Book A Table
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-[85vh] flex items-center"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1400x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Welcome to Cafe Tesu · Delhi
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-5">
              Experience the
              <span className="block italic text-gold">Art of Coffee</span>
              in Delhi
            </h1>
            <p className="text-white/80 text-lg mb-2 font-light">
              Fresh Coffee, Delicious Food, Cozy Vibes
            </p>
            <p className="text-white/65 text-base mb-10">
              Come discover your perfect cup in the heart of Delhi
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => smoothScroll("#menu")}
                className="btn-gold px-7 py-3 rounded-full text-base"
                data-ocid="hero.primary_button"
              >
                View Menu
              </button>
              <button
                type="button"
                onClick={() => smoothScroll("#contact")}
                className="btn-outline-white px-7 py-3 rounded-full text-base"
                data-ocid="hero.secondary_button"
              >
                Visit Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────────────── */}
      <section id="about" className="bg-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-card"
            >
              <img
                src="/assets/generated/gallery-interior.dim_600x400.jpg"
                alt="Cafe Tesu interior"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true }}
            >
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-3">
                Our Story
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-espresso mb-6 leading-tight">
                About Cafe Tesu
              </h2>
              <div className="space-y-4 text-brown text-base leading-relaxed">
                <p>
                  Nestled in the heart of Delhi, Cafe Tesu was born from a
                  simple yet heartfelt idea — to create a cozy haven where every
                  cup tells a story. Whether you're seeking a quiet corner to
                  work, catching up with friends, or simply craving something
                  truly delicious, Tesu welcomes you with warmth.
                </p>
                <p>
                  We believe great coffee deserves great company. Our baristas
                  craft every espresso with precision and care, while our
                  kitchen brings you wholesome, flavourful bites made from the
                  freshest local ingredients.
                </p>
                <p>
                  From the first sip of your morning latte to the last bite of a
                  warm brownie, we're here to make your day a little more
                  delightful — one cup at a time.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-warm">
                {[
                  { value: "5+", label: "Years of Love" },
                  { value: "50+", label: "Menu Items" },
                  { value: "10K+", label: "Happy Guests" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-display text-3xl font-bold text-gold">
                      {stat.value}
                    </p>
                    <p className="text-sm text-brown/70 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Menu ─────────────────────────────────────────────────────── */}
      <section id="menu" className="bg-cream-dark py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-3">
              What We Serve
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-espresso">
              Our Menu
            </h2>
          </div>

          {/* Category tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {(Object.keys(menuItems) as MenuCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "btn-gold shadow-card"
                    : "bg-white text-brown border border-warm hover:border-[oklch(0.725_0.1_65)] hover:text-gold"
                }`}
                data-ocid="menu.tab"
              >
                {categoryIcons[cat]}
                {cat}
              </button>
            ))}
          </div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {menuItems[activeCategory].map((item, idx) => (
                <div
                  key={item.name}
                  className="bg-white rounded-[14px] shadow-card card-hover p-6 flex flex-col gap-3"
                  data-ocid={`menu.item.${idx + 1}`}
                >
                  <div className="text-4xl">{item.emoji}</div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-espresso">
                      {item.name}
                    </h3>
                    <p className="text-brown/70 text-sm mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-auto pt-3 border-t border-warm">
                    <span className="text-gold font-bold font-display text-lg">
                      ₹{item.price}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────── */}
      <section id="gallery" className="bg-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-3">
              Our Space
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-espresso">
              Moments at Cafe Tesu
            </h2>
          </div>

          {/* Mosaic grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[220px]">
            <div className="gallery-img rounded-[10px] overflow-hidden row-span-2">
              <img
                src={galleryImages[0].src}
                alt={galleryImages[0].alt}
                className="w-full h-full object-cover transition-transform duration-500"
              />
            </div>
            <div className="gallery-img rounded-[10px] overflow-hidden">
              <img
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                className="w-full h-full object-cover transition-transform duration-500"
              />
            </div>
            <div className="gallery-img rounded-[10px] overflow-hidden row-span-2">
              <img
                src={galleryImages[3].src}
                alt={galleryImages[3].alt}
                className="w-full h-full object-cover transition-transform duration-500"
              />
            </div>
            <div className="gallery-img rounded-[10px] overflow-hidden">
              <img
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                className="w-full h-full object-cover transition-transform duration-500"
              />
            </div>
            <div className="gallery-img rounded-[10px] overflow-hidden col-span-2 md:col-span-1">
              <img
                src={galleryImages[4].src}
                alt={galleryImages[4].alt}
                className="w-full h-full object-cover transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────────── */}
      <section className="bg-cream-dark py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-3">
              Our Promise
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-espresso">
              Why Choose Cafe Tesu
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-[14px] shadow-card card-hover p-8 flex flex-col items-center text-center gap-4"
                data-ocid={`features.card.${idx + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-gold"
                  style={{ backgroundColor: "oklch(0.963 0.018 88)" }}
                >
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-espresso">
                  {item.title}
                </h3>
                <p className="text-brown/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────── */}
      <section id="contact" className="bg-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-3">
              Find Us
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-espresso">
              Visit Us in Delhi
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden shadow-card min-h-[360px]">
              <iframe
                title="Cafe Tesu Location - Delhi"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.1850%2C28.6300%2C77.2200%2C28.6500&layer=mapnik&marker=28.6400%2C77.2000"
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center gap-7">
              {[
                {
                  icon: <MapPin className="w-5 h-5" />,
                  label: "Address",
                  value: "Delhi, India",
                },
                {
                  icon: <Phone className="w-5 h-5" />,
                  label: "Phone",
                  value: "+91 98765 43210",
                },
                {
                  icon: <Clock className="w-5 h-5" />,
                  label: "Opening Hours",
                  value: "Monday – Sunday, 10 AM – 10 PM",
                },
                {
                  icon: <Mail className="w-5 h-5" />,
                  label: "Email",
                  value: "hello@cafetesu.in",
                },
              ].map((detail) => (
                <div key={detail.label} className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-gold flex-shrink-0"
                    style={{ backgroundColor: "oklch(0.947 0.022 85)" }}
                  >
                    {detail.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-brown/50 mb-0.5">
                      {detail.label}
                    </p>
                    <p className="text-brown font-medium text-base">
                      {detail.value}
                    </p>
                  </div>
                </div>
              ))}

              <a
                href="https://www.openstreetmap.org/?mlat=28.64&mlon=77.20#map=14/28.64/77.20"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm self-start mt-2"
                data-ocid="contact.primary_button"
              >
                <ExternalLink className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="bg-espresso pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <p className="font-display text-2xl font-bold text-gold mb-3">
                Cafe Tesu
              </p>
              <p className="text-white/55 text-sm leading-relaxed">
                Fresh Coffee, Delicious Food, Cozy Vibes.
                <br />
                Your favourite spot in Delhi.
              </p>
            </div>

            <div>
              <p className="text-white/80 font-semibold text-sm uppercase tracking-widest mb-4">
                Quick Links
              </p>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-white/50 hover:text-gold text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-white/80 font-semibold text-sm uppercase tracking-widest mb-4">
                Follow Us
              </p>
              <div className="flex gap-4">
                {[
                  {
                    icon: <SiInstagram className="w-5 h-5" />,
                    label: "Instagram",
                    href: "https://instagram.com",
                  },
                  {
                    icon: <SiFacebook className="w-5 h-5" />,
                    label: "Facebook",
                    href: "https://facebook.com",
                  },
                  {
                    icon: <SiX className="w-5 h-5" />,
                    label: "X / Twitter",
                    href: "https://x.com",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-gold hover:bg-white/10 transition-colors"
                    data-ocid="footer.link"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
              <p className="text-white/50 text-sm mt-6 leading-relaxed">
                Delhi, India
                <br />
                hello@cafetesu.in
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
            <p>© {currentYear} Cafe Tesu. All rights reserved.</p>
            <p>
              Built with ♥ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
