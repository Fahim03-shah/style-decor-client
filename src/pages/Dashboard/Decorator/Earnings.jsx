import { useQuery } from "@tanstack/react-query";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { FiDollarSign, FiClock, FiCheckCircle, FiBriefcase } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PageHeader from "../../../components/dashboard/PageHeader";
import StatCard from "../../../components/dashboard/StatCard";
import LoadingSpinner from "../../../components/shared/LoadingSpinner";
import StatusBadge from "../../../components/shared/StatusBadge";
import { formatBDT, formatDate } from "../../../utils/format";

const Earnings = () => {
  const axiosSecure = useAxiosSecure();
  const { data, isLoading } = useQuery({
    queryKey: ["decorator-earnings"],
    queryFn: async () => (await axiosSecure.get("/decorator/earnings")).data,
  });

  if (isLoading) return <LoadingSpinner />;
  const share = Math.round((data?.share || 0) * 100);
  const monthly = (data?.monthly || []).map((m) => {
    const [y, mo] = m.month.split("-");
    return { ...m, label: new Date(Number(y), Number(mo) - 1).toLocaleDateString("en-GB", { month: "short", year: "2-digit" }) };
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Earnings Summary" subtitle={`You earn ${share}% of each completed project's value.`} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiDollarSign} label="Total earned" value={formatBDT(data?.totalEarned)} tone="success" />
        <StatCard icon={FiClock} label="Pending (active jobs)" value={formatBDT(data?.pendingEarning)} tone="accent" />
        <StatCard icon={FiCheckCircle} label="Completed projects" value={data?.completedCount || 0} />
        <StatCard icon={FiBriefcase} label="Active projects" value={data?.activeCount || 0} tone="secondary" />
      </div>

      <div className="card-soft p-5">
        <h3 className="font-semibold">Monthly earnings</h3>
        <div className="mt-4 h-64">
          {monthly.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="#e9dccb" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#6b5f57" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#6b5f57" }} axisLine={false} tickLine={false} width={56} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e9dccb", background: "#fffaf3" }}
                  cursor={{ fill: "rgba(31,75,71,0.06)" }}
                  formatter={(v) => [formatBDT(v), "Earned"]}
                />
                <Bar dataKey="amount" fill="#1f4b47" radius={[4, 4, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="grid h-full place-items-center rounded-xl bg-base-200 text-sm text-base-content/60">
              Complete a project to see earnings here.
            </div>
          )}
        </div>
      </div>

      <div className="card-soft p-5">
        <h3 className="font-semibold">Payment history</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="table">
            <thead>
              <tr><th>Service</th><th>Client</th><th>Event date</th><th>Client paid</th><th>Your share</th><th>Status</th></tr>
            </thead>
            <tbody>
              {(data?.history || []).map((h) => (
                <tr key={h._id}>
                  <td className="font-medium">{h.serviceName}</td>
                  <td>{h.userName}</td>
                  <td className="whitespace-nowrap">{formatDate(h.bookingDate)}</td>
                  <td>{formatBDT(h.totalCost)}</td>
                  <td className="font-semibold text-success">{formatBDT(h.earning)}</td>
                  <td><StatusBadge status={h.status} /></td>
                </tr>
              ))}
              {!data?.history?.length && (
                <tr><td colSpan={6} className="text-center text-sm text-base-content/60">No paid projects yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Earnings;
