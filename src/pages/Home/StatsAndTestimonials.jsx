import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import axiosPublic from "../../api/axiosPublic";
import SectionTitle from "../../components/shared/SectionTitle";
import Rating from "../../components/shared/Rating";

const testimonials = [
  { name: "Nusrat J.", event: "Wedding reception, Chattogram", text: "The stage looked exactly like the mood board. Watching the status change from 'On the way' to 'Completed' took a lot of stress away on the day.", rating: 5 },
  { name: "Tanvir A.", event: "Office makeover, Dhaka", text: "Booking was quick and the decorator arrived on time. Our reception area looks like a different office now.", rating: 4.5 },
  { name: "Farzana R.", event: "Birthday party, Sylhet", text: "Balloon arch, backdrop and the cake table were all done in three hours. My daughter loved it!", rating: 5 },
];

export const StatsStrip = () => {
  const { data } = useQuery({
    queryKey: ["public-stats"],
    queryFn: async () => (await axiosPublic.get("/stats/public")).data,
  });
  const stats = [
    { label: "Decoration packages", value: data?.services ?? "—" },
    { label: "Active decorators", value: data?.decorators ?? "—" },
    { label: "Projects completed", value: data?.completed ?? "—" },
    { label: "Happy clients", value: data?.clients ?? "—" },
  ];
  return (
    <div className="container-x -mt-10 relative z-10">
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-lg md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-3xl font-semibold text-primary">{s.value}</p>
            <p className="text-xs text-base-content/60 md:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Testimonials = () => (
  <section className="section-y">
    <div className="container-x">
      <SectionTitle eyebrow="Client stories" title="Loved by hosts across Bangladesh" />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-soft flex flex-col gap-4 p-6"
          >
            <FaQuoteLeft className="text-2xl text-accent" />
            <blockquote className="flex-1 text-base-content/80">{t.text}</blockquote>
            <figcaption className="border-t border-base-300 pt-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-xs text-base-content/60">{t.event}</p>
              <div className="mt-1"><Rating value={t.rating} showValue={false} /></div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);
