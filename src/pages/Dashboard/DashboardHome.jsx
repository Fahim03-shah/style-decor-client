import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FiCalendar, FiCreditCard, FiDollarSign, FiUsers, FiBriefcase, FiLayers, FiClock, FiCheckCircle } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import useRole from "../../hooks/useRole";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import StatCard from "../../components/dashboard/StatCard";
import PageHeader from "../../components/dashboard/PageHeader";
import StatusBadge from "../../components/shared/StatusBadge";
import { formatBDT, formatDate, localISODate } from "../../utils/format";

const UserOverview = () => {
  const axiosSecure = useAxiosSecure();
  const { data, isLoading } = useQuery({
    queryKey: ["my-bookings", "overview"],
    queryFn: async () => (await axiosSecure.get("/bookings/my", { params: { limit: 5, sort: "newest" } })).data,
  });
  const { data: payments } = useQuery({
    queryKey: ["my-payments", "overview"],
    queryFn: async () => (await axiosSecure.get("/payments/my", { params: { limit: 50 } })).data,
  });
  if (isLoading) return <LoadingSpinner />;
  const spent = (payments?.items || []).reduce((s, p) => s + p.amount, 0);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={FiCalendar} label="Total bookings" value={data?.total || 0} />
        <StatCard icon={FiCreditCard} label="Payments made" value={payments?.total || 0} tone="secondary" />
        <StatCard icon={FiDollarSign} label="Total spent" value={formatBDT(spent)} tone="success" />
      </div>
      <div className="card-soft mt-6 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent bookings</h2>
          <Link to="/dashboard/my-bookings" className="link link-primary text-sm">View all</Link>
        </div>
        {data?.items?.length ? (
          <ul className="divide-y divide-base-300">
            {data.items.map((b) => (
              <li key={b._id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="font-medium">{b.serviceName}</p>
                  <p className="text-xs text-base-content/60">{formatDate(b.bookingDate)} · {b.timeSlot}</p>
                </div>
                <StatusBadge status={b.status} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-base-content/60">
            No bookings yet. <Link to="/services" className="link link-primary">Browse services</Link>
          </p>
        )}
      </div>
    </>
  );
};

const AdminOverview = () => {
  const axiosSecure = useAxiosSecure();
  const { data, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => (await axiosSecure.get("/admin/stats")).data,
  });
  if (isLoading) return <LoadingSpinner />;
  const t = data?.totals || {};
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiDollarSign} label="Total revenue" value={formatBDT(t.revenue)} hint={`${t.paidOrders || 0} paid orders`} tone="success" />
        <StatCard icon={FiCalendar} label="Bookings" value={t.bookings || 0} />
        <StatCard icon={FiBriefcase} label="Decorators" value={t.decorators || 0} tone="secondary" />
        <StatCard icon={FiUsers} label="Customers" value={t.users || 0} tone="accent" />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Link to="/dashboard/manage-bookings" className="card-soft p-5 transition hover:border-primary">
          <FiCalendar className="text-2xl text-primary" />
          <p className="mt-3 font-semibold">Assign decorators</p>
          <p className="text-sm text-base-content/60">Paid bookings waiting for a team</p>
        </Link>
        <Link to="/dashboard/manage-services" className="card-soft p-5 transition hover:border-primary">
          <FiLayers className="text-2xl text-primary" />
          <p className="mt-3 font-semibold">{t.services || 0} services</p>
          <p className="text-sm text-base-content/60">Create, edit or remove packages</p>
        </Link>
        <Link to="/dashboard/analytics" className="card-soft p-5 transition hover:border-primary">
          <FiDollarSign className="text-2xl text-primary" />
          <p className="mt-3 font-semibold">Revenue & analytics</p>
          <p className="text-sm text-base-content/60">Demand charts and monthly revenue</p>
        </Link>
      </div>
    </>
  );
};

const DecoratorOverview = () => {
  const axiosSecure = useAxiosSecure();
  const today = localISODate();
  const { data: todayData, isLoading } = useQuery({
    queryKey: ["decorator-today", today],
    queryFn: async () => (await axiosSecure.get("/decorator/today", { params: { date: today } })).data,
  });
  const { data: earnings } = useQuery({
    queryKey: ["decorator-earnings"],
    queryFn: async () => (await axiosSecure.get("/decorator/earnings")).data,
  });
  if (isLoading) return <LoadingSpinner />;
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiClock} label="Today's jobs" value={todayData?.items?.length || 0} />
        <StatCard icon={FiBriefcase} label="Active projects" value={earnings?.activeCount || 0} tone="secondary" />
        <StatCard icon={FiCheckCircle} label="Completed" value={earnings?.completedCount || 0} tone="success" />
        <StatCard icon={FiDollarSign} label="Total earned" value={formatBDT(earnings?.totalEarned)} tone="accent" />
      </div>
      <div className="card-soft mt-6 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Today · {formatDate(today)}</h2>
          <Link to="/dashboard/today" className="link link-primary text-sm">Open schedule</Link>
        </div>
        {todayData?.items?.length ? (
          <ul className="divide-y divide-base-300">
            {todayData.items.map((b) => (
              <li key={b._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{b.serviceName}</p>
                  <p className="text-xs text-base-content/60">{b.timeSlot} · {b.location}</p>
                </div>
                <span className="badge badge-secondary badge-soft">{b.projectStatus}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-base-content/60">No jobs scheduled for today.</p>
        )}
      </div>
    </>
  );
};

const DashboardHome = () => {
  const { user } = useAuth();
  const { role, roleLoading } = useRole();
  if (roleLoading) return <LoadingSpinner />;
  return (
    <div>
      <PageHeader
        title={`Hello, ${user?.displayName?.split(" ")[0] || "there"} 👋`}
        subtitle={
          role === "admin"
            ? "Here's how StyleDecor is doing."
            : role === "decorator"
              ? "Your projects and schedule at a glance."
              : "Track your bookings and payments."
        }
      />
      {role === "admin" ? <AdminOverview /> : role === "decorator" ? <DecoratorOverview /> : <UserOverview />}
    </div>
  );
};

export default DashboardHome;
