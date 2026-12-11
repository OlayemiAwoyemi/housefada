import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/HouseFada_Logo.png";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
        <Link to="/" className="shrink-0">
          <img src={logo} alt="HouseFada" className="h-8" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Button
              key={link.label}
              type="button"
              variant="ghost"
              onClick={() => scrollTo(link.href)}
              className="h-10 rounded-none px-0 font-mono-ui text-[12px] font-medium uppercase text-muted-foreground hover:bg-transparent hover:text-foreground"
            >
              {link.label}
            </Button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#services"
            onClick={(e) => { e.preventDefault(); scrollTo("#services"); }}
            className="font-mono-ui text-[12px] font-semibold uppercase border border-border text-foreground px-5 py-2.5 rounded-md hover:bg-surface-hover transition-all"
          >
            Explore Services
          </a>
          <a
            href="https://wa.me/2348160169189?text=Hello%20HouseFada%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services!"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-ui text-[12px] font-semibold uppercase bg-accent text-accent-foreground px-5 py-2.5 rounded-md hover:bg-accent/90 transition-all"
          >
            Talk to Us
          </a>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-muted-foreground hover:bg-surface-hover hover:text-foreground"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {links.map((link) => (
                <Button
                  key={link.label}
                  type="button"
                  variant="ghost"
                  onClick={() => scrollTo(link.href)}
                  className="block h-10 justify-start rounded-none px-0 font-mono-ui text-[12px] font-medium uppercase text-muted-foreground hover:bg-transparent hover:text-foreground"
                >
                  {link.label}
                </Button>
              ))}
              <a
                href="https://wa.me/2348160169189?text=Hello%20HouseFada%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services!"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-base font-medium uppercase tracking-wider text-accent"
              >
                Talk to Us →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
