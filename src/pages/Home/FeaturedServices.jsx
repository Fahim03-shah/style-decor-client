import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FiArrowRight } from "react-icons/fi";
import axiosPublic from "../../api/axiosPublic";
import SectionTitle from "../../components/shared/SectionTitle";
import ServiceCard from "../../components/cards/ServiceCard";
import { CardGridSkeleton } from "../../components/shared/Skeletons";
import EmptyState from "../../components/shared/EmptyState";

const FeaturedServices = () => {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["services", "featured"],
    queryFn: async () => (await axiosPublic.get("/services/featured")).data,
  });

  return (
    <section className="section-y">
      <div className="container-x">
        <SectionTitle
          eyebrow="Our packages"
          title="Decoration services for every occasion"
          subtitle="From a cozy bedroom refresh to a full wedding stage, our packages are priced clearly and done by vetted decorators."
        />
        {isLoading ? (
          <CardGridSkeleton count={8} cols="sm:grid-cols-2 lg:grid-cols-4" />
        ) : isError || !data.length ? (
          <EmptyState title="No services yet" message="Services will appear here once the admin adds them." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.map((s, i) => (
              <ServiceCard key={s._id} service={s} index={i} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link to="/services" className="btn btn-outline btn-primary rounded-full">
            View all services <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
