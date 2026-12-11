import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import logo from "@/assets/HouseFada_Logo.png";
import cleaningImage from "@/assets/service-cleaning.jpg";
import culinaryImage from "@/assets/service-culinary.jpg";
import agroFreshImage from "@/assets/service-agrofresh.jpg";

const HeroSection = () => {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-16 dot-pattern">
      <div className="pointer-events-none absolute inset-0 subtle-grid opacity-70" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img src={logo} alt="HouseFada" className="mb-8 h-9 w-auto object-contain object-left" />
            <div className="mb-6 inline-flex items-center gap-2 border-y border-border py-2 pr-3">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="font-mono-ui text-[11px] uppercase text-muted-foreground">Premium living solutions for modern Nigeria</span>
            </div>

            <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.04] sm:text-5xl lg:text-6xl">
              Premium living
              <br />
              solutions built for
              <br />
              <span className="text-accent">modern Nigeria</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Since 2017, HouseFada has delivered top-tier services across cleaning, culinary, mobility, agriculture, automotive, technology, real estate, publishing, and travel — empowering thousands of Nigerians to live smarter, better, and more conveniently every day.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#services"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-md bg-accent px-6 py-3 font-mono-ui text-[12px] font-semibold uppercase text-accent-foreground transition-all hover:bg-accent/90"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/2348160169189?text=Hello%20HouseFada%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services!"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-md border border-border px-6 py-3 font-mono-ui text-[12px] font-semibold uppercase text-foreground transition-all hover:bg-surface-hover"
              >
                Talk to Our Team
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            <div className="mt-10 flex items-center gap-5 border-t border-border pt-5">
              <span className="font-display text-3xl font-bold text-accent">09</span>
              <span className="max-w-[12rem] font-mono-ui text-[10px] uppercase leading-relaxed text-muted-foreground">Service verticals. One trusted HouseFada team.</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="grid h-[250px] grid-cols-[1.15fr_0.85fr] gap-3 sm:h-[320px] lg:h-[430px]">
              <Link to="/cleaning" onClick={() => window.scrollTo(0, 0)} className="group relative row-span-2 overflow-hidden rounded-md border border-border">
                <img src={cleaningImage} alt="HouseFada cleaning professionals at work" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 font-mono-ui text-[11px] font-semibold uppercase text-foreground">Cleaning Services</span>
              </Link>
              <Link to="/culinary" onClick={() => window.scrollTo(0, 0)} className="group relative overflow-hidden rounded-md border border-border">
                <img src={culinaryImage} alt="HouseFada chef preparing a meal" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono-ui text-[10px] font-semibold uppercase text-foreground">Culinary</span>
              </Link>
              <Link to="/agrofresh" onClick={() => window.scrollTo(0, 0)} className="group relative overflow-hidden rounded-md border border-border">
                <img src={agroFreshImage} alt="Fresh produce at a Nigerian market" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-mono-ui text-[10px] font-semibold uppercase text-foreground">AgroFresh</span>
              </Link>
            </div>
            <div className="absolute -right-2 -top-3 rounded-md bg-accent px-4 py-2.5 text-accent-foreground shadow-lg sm:-right-4 sm:-top-4">
              <div className="font-mono-ui text-[11px] font-bold uppercase">Since 2017</div>
              <div className="mt-0.5 font-mono-ui text-[10px] text-accent-foreground/75">Across Nigeria</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
