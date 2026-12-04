import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FiCheck, FiClock, FiTag, FiArrowLeft, FiUser } from "react-icons/fi";
import axiosPublic from "../../api/axiosPublic";
import useAuth from "../../hooks/useAuth";
import useRole from "../../hooks/useRole";
import Rating from "../../components/shared/Rating";
import { DetailsSkeleton } from "../../components/shared/Skeletons";
import BookingModal from "./BookingModal";
import { capitalize, formatBDT } from "../../utils/format";

const ServiceDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { role } = useRole();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const { data: service, isLoading, isError } = useQuery({
    queryKey: ["service", id],
    queryFn: async () => (await axiosPublic.get(`/services/${id}`)).data,
  });

  if (isLoading) return <DetailsSkeleton />;
  if (isError || !service) {
    return (
      <div className="container-x py-24 text-center">
        <h2 className="text-3xl font-semibold">Service not found</h2>
        <Link to="/services" className="btn btn-primary mt-6">Back to services</Link>
      </div>
    );
  }

  const handleBook = () => {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }
    setOpen(true);
  };

  return (
    <div className="container-x py-10 md:py-14">
      <Link to="/services" className="btn btn-ghost btn-sm mb-6"><FiArrowLeft /> All services</Link>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <img src={service.image} alt={service.service_name} className="h-full max-h-[520px] w-full object-cover" />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-accent capitalize">{service.service_category}</span>
            {service.duration && (
              <span className="badge badge-ghost gap-1"><FiClock /> {service.duration}</span>
            )}
          </div>
          <h1 className="text-4xl font-semibold leading-tight">{service.service_name}</h1>
          <Rating value={service.rating || 4.5} />
          <p className="leading-relaxed text-base-content/75">{service.description}</p>

          {service.features?.length > 0 && (
            <ul className="grid gap-2 sm:grid-cols-2">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-success/15 text-success"><FiCheck /></span>
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="card-soft flex flex-wrap items-center justify-between gap-4 bg-base-200 p-5">
            <div>
              <p className="flex items-center gap-1 text-sm text-base-content/60"><FiTag /> Price</p>
              <p className="font-display text-3xl font-semibold text-primary">
                {formatBDT(service.cost)}
                <span className="ml-1 font-sans text-sm font-normal text-base-content/60">{service.unit}</span>
              </p>
            </div>
            {role === "user" || !user ? (
              <button onClick={handleBook} className="btn btn-primary btn-lg rounded-full">
                Book Now
              </button>
            ) : (
              <p className="text-sm text-base-content/60">Logged in as {role}. Only customers can book.</p>
            )}
          </div>
          {!user && (
            <p className="flex items-center gap-2 text-sm text-base-content/60">
              <FiUser /> You need to log in to book this service.
            </p>
          )}

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-base-300 p-4">
              <p className="font-semibold">In-studio consultation</p>
              <p className="text-base-content/60">Plan with a designer at our studio.</p>
            </div>
            <div className="rounded-xl border border-base-300 p-4">
              <p className="font-semibold">On-site service</p>
              <p className="text-base-content/60">A decorator team sets up at your venue.</p>
            </div>
          </div>
          <p className="text-xs text-base-content/50">Category: {capitalize(service.service_category)} · Listed by {service.createdByEmail}</p>
        </div>
      </div>

      {open && <BookingModal service={service} onClose={() => setOpen(false)} />}
    </div>
  );
};

export default ServiceDetails;
