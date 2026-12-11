import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Utensils, Truck, Leaf, Car, Cpu, Building2, BookOpen, Plane } from "lucide-react";
import cleaningImage from "@/assets/service-cleaning.jpg";
import culinaryImage from "@/assets/service-culinary.jpg";
import mobilityImage from "@/assets/service-mobility.jpg";
import agroFreshImage from "@/assets/service-agrofresh.jpg";
import autoHubImage from "@/assets/service-autohub.jpg";
import techImage from "@/assets/service-tech.jpg";
import realEstateImage from "@/assets/service-realestate.jpg";
import publishingImage from "@/assets/service-publishing.jpg";
import travelImage from "@/assets/service-travel.jpg";

const services = [
  {
    name: "Cleaning Services",
    description: "Premium residential and commercial cleaning solutions. From deep sanitisation to routine upkeep, our trained professionals ensure every space is spotless, hygienic, and welcoming — on your schedule.",
    icon: Sparkles,
    href: "/cleaning",
    image: cleaningImage,
  },
  {
    name: "Culinary Services",
    description: "From daily meal plans to full-scale event catering, our chefs craft delicious, nutritious meals using the freshest local ingredients. Experience restaurant-quality dining in the comfort of your home.",
    icon: Utensils,
    href: "/culinary",
    image: culinaryImage,
  },
  {
    name: "Mobility Solutions",
    description: "Executive rides, airport transfers, corporate fleet management, and logistics support across Nigeria. Travel in comfort and style with our professional, vetted drivers and well-maintained vehicles.",
    icon: Truck,
    href: "/mobility",
    image: mobilityImage,
  },
  {
    name: "AgroFresh",
    description: "Farm-to-table freshness delivered to your doorstep. We source premium vegetables, fruits, grains, and spices directly from trusted farms, ensuring quality produce with complete traceability.",
    icon: Leaf,
    href: "/agrofresh",
    image: agroFreshImage,
  },
  {
    name: "AutoHub",
    description: "Your one-stop automotive partner — offering new and pre-owned vehicles, comprehensive maintenance, professional inspections, and flexible financing options tailored to your needs.",
    icon: Car,
    href: "/autohub",
    image: autoHubImage,
  },
  {
    name: "Tech Innovations",
    description: "Stay ahead with the latest gadgets, smart home installations, IT infrastructure services, and dedicated tech support. We bring cutting-edge technology solutions to homes and businesses alike.",
    icon: Cpu,
    href: "/tech",
    image: techImage,
  },
  {
    name: "Real Estate & Construction",
    description: "From land acquisition and architectural design to full-scale construction, renovation, and bespoke interior decoration — we transform your property visions into stunning realities.",
    icon: Building2,
    href: "/realestate",
    image: realEstateImage,
  },
  {
    name: "Publishing & Printing",
    description: "Complete book publishing, commercial printing, branded stationery, and print media solutions. We bring your ideas to life with precision, quality, and exceptional craftsmanship.",
    icon: BookOpen,
    href: "/publishing",
    image: publishingImage,
  },
  {
    name: "Travel & Tourism",
    description: "Flight bookings, visa processing, curated holiday packages, and corporate travel management. We make every journey seamless, affordable, and unforgettable for Nigerians everywhere.",
    icon: Plane,
    href: "/travel",
    image: travelImage,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 section-grey">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-5"
        >
          <span className="font-mono-ui text-[11px] font-semibold text-accent uppercase">Our Services</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-12 md:mb-16 max-w-2xl"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.05] font-display">
            One Brand. Every <span className="text-accent">Solution.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base leading-relaxed">
            Since 2017, HouseFada has empowered modern living by delivering premium services across nine verticals. We handle the complexities of everyday life so you can focus on what truly matters — your family, your career, and your ambitions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <Link
                to={service.href}
                onClick={() => window.scrollTo(0, 0)}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-background transition-colors duration-200 hover:border-accent/40 hover:bg-surface"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                  <img src={service.image} alt={`${service.name} in action`} loading="lazy" width={800} height={450} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/45 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-md border border-border/70 bg-background/85 text-accent backdrop-blur-sm">
                    <service.icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="mb-2 font-display text-xl font-bold transition-colors group-hover:text-accent">{service.name}</h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  <span className="inline-flex items-center gap-2 font-mono-ui text-[11px] font-semibold uppercase text-accent transition-all group-hover:gap-3">
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
