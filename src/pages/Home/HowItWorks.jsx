import { motion } from "framer-motion";
import { FiSearch, FiCalendar, FiCreditCard, FiUsers, FiCheckCircle } from "react-icons/fi";
import SectionTitle from "../../components/shared/SectionTitle";

const steps = [
  { icon: FiSearch, title: "Browse", text: "Explore packages by category and budget." },
  { icon: FiCalendar, title: "Pick a slot", text: "Choose a date, time and studio or on-site mode." },
  { icon: FiCreditCard, title: "Pay securely", text: "Pay online with Stripe and get a receipt." },
  { icon: FiUsers, title: "Team assigned", text: "We match a decorator who fits your project." },
  { icon: FiCheckCircle, title: "Track & enjoy", text: "Follow progress live until it's completed." },
];

const HowItWorks = () => (
  <section className="section-y bg-secondary text-secondary-content">
    <div className="container-x">
      <SectionTitle
        eyebrow="How it works"
        title={<span className="text-secondary-content">From idea to setup in five steps</span>}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative rounded-2xl bg-secondary-content/5 p-6 ring-1 ring-secondary-content/10"
          >
            <span className="absolute right-5 top-4 font-display text-4xl text-secondary-content/15">0{i + 1}</span>
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent text-xl text-accent-content">
              <Icon />
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-secondary-content/70">{text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
