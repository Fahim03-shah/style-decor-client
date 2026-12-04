import { motion } from "framer-motion";
import { FiMapPin, FiAward } from "react-icons/fi";
import Rating from "../shared/Rating";

const DecoratorCard = ({ decorator, index = 0 }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.4, delay: (index % 4) * 0.07 }}
    className="card-soft flex flex-col items-center p-6 text-center transition hover:shadow-lg"
  >
    <div className="avatar mb-4">
      <div className="w-24 rounded-full ring-4 ring-accent/40 ring-offset-2 ring-offset-base-100">
        <img
          src={decorator.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(decorator.name)}&background=1f4b47&color=fff`}
          alt={decorator.name}
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
    <h3 className="text-lg font-semibold">{decorator.name}</h3>
    <div className="mt-1">
      <Rating value={decorator.rating || 4.5} />
    </div>
    <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-base-content/60">
      {decorator.district && (
        <span className="inline-flex items-center gap-1"><FiMapPin /> {decorator.district}</span>
      )}
      <span className="inline-flex items-center gap-1"><FiAward /> {decorator.experience || 1}+ yrs</span>
      <span>{decorator.completedProjects || 0} projects</span>
    </div>
    <div className="mt-4 flex flex-wrap justify-center gap-1.5">
      {(decorator.specialties || []).slice(0, 3).map((s) => (
        <span key={s} className="badge badge-secondary badge-soft badge-sm">{s}</span>
      ))}
    </div>
  </motion.article>
);

export default DecoratorCard;
