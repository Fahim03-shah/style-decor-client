import { Link } from "react-router";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import Rating from "../shared/Rating";
import { formatBDT } from "../../utils/format";

const FALLBACK = "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=70";

const ServiceCard = ({ service, index = 0 }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
    className="card-soft group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"
  >
    <figure className="relative h-52 overflow-hidden">
      <img
        src={service.image || FALLBACK}
        alt={service.service_name}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span className="badge badge-accent absolute left-4 top-4 capitalize shadow">{service.service_category}</span>
    </figure>
    <div className="flex flex-1 flex-col gap-3 p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug">{service.service_name}</h3>
      </div>
      <p className="line-clamp-2 text-sm text-base-content/70">{service.description}</p>
      <Rating value={service.rating || 4.5} />
      <div className="mt-auto flex items-end justify-between border-t border-base-300 pt-4">
        <div>
          <p className="text-xs text-base-content/60">Starting from</p>
          <p className="font-display text-xl font-semibold text-primary">
            {formatBDT(service.cost)} <span className="font-sans text-xs font-normal text-base-content/60">/ {service.unit?.replace("per ", "")}</span>
          </p>
        </div>
        <Link to={`/services/${service._id}`} className="btn btn-sm btn-primary">
          Details <FiArrowUpRight />
        </Link>
      </div>
    </div>
  </motion.article>
);

export default ServiceCard;
