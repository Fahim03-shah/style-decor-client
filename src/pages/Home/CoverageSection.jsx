import { Link } from "react-router";
import { FiMapPin } from "react-icons/fi";
import SectionTitle from "../../components/shared/SectionTitle";
import CoverageMap from "../../components/map/CoverageMap";
import coverage from "../../data/coverage";

const CoverageSection = () => (
  <section className="section-y">
    <div className="container-x grid items-center gap-10 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <SectionTitle
          center={false}
          eyebrow="Service coverage"
          title={`On-site decoration in ${coverage.length} districts`}
          subtitle="Studio hubs in Dhaka, Chattogram and Sylhet, with mobile teams that travel to the districts around them."
        />
        <div className="flex flex-wrap gap-2">
          {coverage.slice(0, 8).map((c) => (
            <span key={c.district} className="badge badge-lg badge-outline gap-1">
              <FiMapPin className="text-primary" /> {c.district}
            </span>
          ))}
        </div>
        <Link to="/coverage" className="btn btn-primary mt-8 rounded-full">Check your area</Link>
      </div>
      <div className="lg:col-span-3">
        <CoverageMap />
      </div>
    </div>
  </section>
);

export default CoverageSection;
