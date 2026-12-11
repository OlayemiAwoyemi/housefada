import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, LucideIcon } from "lucide-react";
import logo from "@/assets/HouseFada_Logo.png";
import footerLogo from "@/assets/HouseFada_Logo_Footer.png";

interface ServiceFeature {
  title: string;
  description: string;
}

interface ServicePageLayoutProps {
  tag: string;
  title: string;
  accent: string;
  description: string;
  longDescription: string;
  overviewImage: string;
  features: ServiceFeature[];
  icon: LucideIcon;
  whatsappMessage: string;
}

const ServicePageLayout = ({
  tag,
  title,
  accent,
  description,
  longDescription,
  overviewImage,
  features,
  icon: Icon,
  whatsappMessage,
}: ServicePageLayoutProps) => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Sticky top bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
          <Link to="/" className="shrink-0">
            <img src={logo} alt="HouseFada" className="h-8" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <span className="font-mono-ui text-[11px] font-semibold uppercase text-accent">{tag}</span>
              <h1 className="mt-3 font-display text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl">
                {title} <span className="text-accent">{accent}</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
              <div className="mt-8">
                <a
                  href={`https://wa.me/2348160169189?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center gap-2.5 rounded-md bg-accent px-6 py-3 font-mono-ui text-[11px] font-semibold uppercase text-accent-foreground transition-all hover:bg-accent/90"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border">
              <img src={overviewImage} alt={`${tag} services`} className="h-full w-full object-cover" width={1000} height={750} fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-md border border-border/70 bg-background/85 px-4 py-3 backdrop-blur-sm">
                <Icon className="h-5 w-5 text-accent" />
                <span className="font-mono-ui text-[10px] font-semibold uppercase text-foreground">{tag}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 md:py-24 section-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div>
              <span className="font-mono-ui text-[11px] font-semibold uppercase text-accent">Overview</span>
              <p className="mt-5 text-base leading-relaxed text-foreground-on-light/80">
                {longDescription}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-16 md:py-24 section-grey">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <span className="font-mono-ui text-[11px] font-semibold uppercase text-accent">What We Offer</span>
            <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
              Our <span className="text-accent">Capabilities</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-md border border-border bg-background p-6 md:p-7"
              >
                <div className="text-xs font-bold text-accent mb-3 tracking-wider">0{index + 1}</div>
                <h3 className="mb-2 font-display text-base font-bold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 section-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-5 font-display text-2xl font-bold text-foreground-on-light md:text-3xl">
              Ready to Get <span className="text-accent">Started?</span>
            </h2>
            <p className="text-muted-on-light text-base max-w-md mx-auto mb-8">
              Reach out to us on WhatsApp and let's discuss how HouseFada can simplify your life. We've been doing this since 2017 — you're in good hands.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={`https://wa.me/2348160169189?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-md bg-accent px-6 py-3 font-mono-ui text-[11px] font-semibold uppercase text-accent-foreground transition-all hover:bg-accent/90"
              >
                Chat on WhatsApp
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/"
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-foreground-on-light/20 px-6 py-3 font-mono-ui text-[11px] font-semibold uppercase text-foreground-on-light transition-all hover:bg-surface-light-hover"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="inline-block">
            <img src={footerLogo} alt="HouseFada" className="h-7" />
          </Link>
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} HouseFada · RC 9363567 · Est. 2017
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServicePageLayout;
