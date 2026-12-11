import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="section-grey border-y border-border py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-mono-ui text-[11px] font-semibold uppercase text-accent">Get in Touch</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
                Ready to Experience <span className="text-accent">HouseFada?</span>
              </h2>
              <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-md">
                Whether you need a spotless home, a gourmet meal, a reliable ride, fresh produce, a new vehicle, expert tech support, a dream home built, books published, or a trip planned — we're just one message away. Join thousands of satisfied clients who have trusted HouseFada since 2017.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/2348160169189?text=Hello%20HouseFada%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center gap-2.5 rounded-md bg-accent px-6 py-3 font-mono-ui text-[11px] font-semibold uppercase text-accent-foreground transition-all hover:bg-accent/90"
                >
                  Chat on WhatsApp
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              {[
                { label: "Phone", icon: Phone, content: <a href="tel:+2348160169189" className="transition-colors hover:text-accent">+234 816 016 9189</a> },
                { label: "Email", icon: Mail, content: <a href="mailto:housefada@yahoo.com" className="break-all transition-colors hover:text-accent">housefada@yahoo.com</a> },
                { label: "Address", icon: MapPin, content: <span>Redemption City, Mowe,<br />Ogun State, Nigeria</span> },
                { label: "Established", icon: CalendarDays, content: <span>2017</span> },
              ].map(({ label, icon: Icon, content }) => (
                <div key={label} className="grid grid-cols-[1fr_auto] items-start gap-4 border-t border-border py-4 sm:grid-cols-[minmax(8rem,0.65fr)_1.35fr]">
                  <span className="font-mono-ui text-[10px] font-semibold uppercase text-muted-foreground">{label}</span>
                  <div className="flex min-w-0 items-start gap-3 text-sm text-foreground sm:text-base">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div className="min-w-0">{content}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
      </div>
    </section>
  );
};

export default ContactSection;
