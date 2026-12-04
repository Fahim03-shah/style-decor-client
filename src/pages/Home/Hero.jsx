import { Link } from "react-router";
import { motion } from "framer-motion";
import { FiArrowRight, FiCalendar, FiStar } from "react-icons/fi";

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=70`;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Hero = () => (
  <section className="relative overflow-hidden bg-base-200">
    {/* decorative blobs */}
    <motion.div
      aria-hidden
      className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl"
      animate={{ scale: [1, 1.15, 1], x: [0, 30, 0] }}
      transition={{ duration: 12, repeat: Infinity }}
    />
    <motion.div
      aria-hidden
      className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl"
      animate={{ scale: [1.1, 1, 1.1], y: [0, -30, 0] }}
      transition={{ duration: 14, repeat: Infinity }}
    />

    <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        <motion.p variants={item} className="eyebrow">Homes · Weddings · Events</motion.p>
        <motion.h1 variants={item} className="text-4xl font-semibold leading-[1.1] md:text-6xl">
          Decor that makes the{" "}
          <span className="relative whitespace-nowrap text-primary">
            moment
            <motion.svg
              viewBox="0 0 200 12"
              className="absolute -bottom-2 left-0 w-full"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
            >
              <motion.path
                d="M2 9 C 50 2, 150 2, 198 9"
                stroke="#e8b04b"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.8, duration: 0.9 }}
              />
            </motion.svg>
          </span>
          , booked in minutes.
        </motion.h1>
        <motion.p variants={item} className="max-w-xl text-lg text-base-content/70">
          Browse decoration packages, check decorator availability, pick a date and pay online. Our team comes to your
          venue, and you can follow every step from your dashboard.
        </motion.p>
        <motion.div variants={item} className="flex flex-wrap gap-3">
          <Link to="/services" className="btn btn-primary btn-lg rounded-full">
            Book Decoration Service <FiArrowRight />
          </Link>
          <Link to="/coverage" className="btn btn-ghost btn-lg rounded-full">
            See coverage area
          </Link>
        </motion.div>
        <motion.div variants={item} className="flex items-center gap-6 pt-2 text-sm text-base-content/70">
          <span className="inline-flex items-center gap-2"><FiStar className="text-accent" /> 4.8 average rating</span>
          <span className="inline-flex items-center gap-2"><FiCalendar className="text-accent" /> Same-week slots</span>
        </motion.div>
      </motion.div>

      <div className="relative hidden h-[520px] lg:block">
        <motion.img
          src={img("photo-1519741497674-611481863552")}
          alt="Wedding stage decoration"
          className="absolute right-0 top-0 h-80 w-72 rounded-3xl object-cover shadow-2xl"
          initial={{ opacity: 0, y: -40, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.img
          src={img("photo-1586023492125-27b2c045efd7")}
          alt="Styled living room"
          className="absolute bottom-0 left-4 h-72 w-80 rounded-3xl object-cover shadow-2xl"
          initial={{ opacity: 0, x: -40, rotate: -6 }}
          animate={{ opacity: 1, x: 0, rotate: -3 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
        <motion.div
          className="absolute bottom-16 right-6 rounded-2xl bg-base-100 p-4 shadow-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{ delay: 1, y: { duration: 4, repeat: Infinity } }}
        >
          <p className="text-xs text-base-content/60">Project status</p>
          <p className="font-semibold text-secondary">Setup in Progress ✨</p>
          <progress className="progress progress-primary mt-2 w-44" value="80" max="100" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
