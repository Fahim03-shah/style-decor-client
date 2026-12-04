import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axiosPublic from "../../api/axiosPublic";
import SectionTitle from "../../components/shared/SectionTitle";
import DecoratorCard from "../../components/cards/DecoratorCard";
import { CardGridSkeleton } from "../../components/shared/Skeletons";
import EmptyState from "../../components/shared/EmptyState";

const TopDecorators = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ["decorators", "top"],
    queryFn: async () => (await axiosPublic.get("/decorators/top")).data,
  });

  return (
    <section className="section-y bg-base-200">
      <div className="container-x">
        <SectionTitle
          eyebrow="Meet the team"
          title="Top rated decorators"
          subtitle="Every decorator is vetted by our admin team and rated by real clients."
        />
        {isLoading ? (
          <CardGridSkeleton count={3} />
        ) : data.length === 0 ? (
          <EmptyState title="Decorators coming soon" message="Our admin team is onboarding decorators." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((d, i) => (
              <DecoratorCard key={d._id} decorator={d} index={i} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link to="/decorators" className="btn btn-outline btn-secondary rounded-full">See all decorators</Link>
        </div>
      </div>
    </section>
  );
};

export default TopDecorators;
