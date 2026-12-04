import { Link } from "react-router";
import { motion } from "framer-motion";
import { FiClock, FiUsers, FiTruck, FiTrendingUp } from "react-icons/fi";
import SectionTitle from "../components/shared/SectionTitle";

const problems = [
  { icon: FiClock, title: "No more walk-in queues", text: "Consultations are booked by time slot, so nobody waits at the studio." },
  { icon: FiUsers, title: "Right decorator, every time", text: "We track each decorator's specialty and calendar before assigning work." },
  { icon: FiTruck, title: "Coordinated on-site work", text: "Every on-site project moves through clear steps, from planning to completion." },
  { icon: FiTrendingUp, title: "Insights for the business", text: "Revenue and demand analytics show what clients want each season." },
];

const About = () => (
  <div>
    <section className="bg-base-200 py-16">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-3">About StyleDecor</p>
          <h1 className="text-4xl font-semibold md:text-5xl">A local decoration studio, now online</h1>
          <p className="mt-5 text-base-content/75">
            StyleDecor started as a small studio in Chattogram decorating holud nights and living rooms. As bookings
            grew, so did the phone calls, the waiting lines and the spreadsheets. We built this platform so clients can
            book in minutes and our decorators can focus on the decorating.
          </p>
          <Link to="/services" className="btn btn-primary mt-8 rounded-full">Explore services</Link>
        </div>
        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=70"
          alt="Decorated venue with lights"
          className="h-96 w-full rounded-3xl object-cover shadow-xl"
        />
      </div>
    </section>
    <section className="section-y">
      <div className="container-x">
        <SectionTitle eyebrow="Why we built it" title="Solving the everyday problems of a decoration business" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-soft p-6">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-xl text-primary"><Icon /></div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-base-content/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
