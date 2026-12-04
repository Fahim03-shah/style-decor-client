import { Link } from "react-router";
import Hero from "./Hero";
import FeaturedServices from "./FeaturedServices";
import HowItWorks from "./HowItWorks";
import TopDecorators from "./TopDecorators";
import CoverageSection from "./CoverageSection";
import { StatsStrip, Testimonials } from "./StatsAndTestimonials";

const Home = () => (
  <>
    <Hero />
    <StatsStrip />
    <FeaturedServices />
    <HowItWorks />
    <TopDecorators />
    <CoverageSection />
    <Testimonials />
    <section className="pb-20">
      <div className="container-x">
        <div className="flex flex-col items-center gap-5 rounded-3xl bg-primary px-6 py-14 text-center text-primary-content md:px-16">
          <h2 className="text-3xl font-semibold md:text-4xl">Not sure where to start?</h2>
          <p className="max-w-xl text-primary-content/80">
            Book a one-hour in-studio consultation. We'll plan the look, the budget and the timeline with you.
          </p>
          <Link to="/services" className="btn btn-accent btn-lg rounded-full">Book Decoration Service</Link>
        </div>
      </div>
    </section>
  </>
);

export default Home;
