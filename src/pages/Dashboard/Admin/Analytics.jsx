import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { FiDollarSign, FiShoppingBag, FiCalendar, FiLayers } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PageHeader from "../../../components/dashboard/PageHeader";
import StatCard from "../../../components/dashboard/StatCard";
import LoadingSpinner from "../../../components/shared/LoadingSpinner";
import Pagination from "../../../components/shared/Pagination";
import { capitalize, formatBDT, formatDateTime } from "../../../utils/format";

// Single-hue marks: each chart encodes one measure, so no categorical palette is needed.
const PRIMARY = "#9a3b24";
const SECONDARY = "#1f4b47";
const GRID = "#e9dccb";
const AXIS = { fontSize: 12, fill: "#6b5f57" };

const tooltipStyle = {
  contentStyle: { borderRadius: 12, border: "1px solid #e9dccb", background: "#fffaf3", fontSize: 13 },
  cursor: { fill: "rgba(154,59,36,0.06)" },
};

const monthLabel = (m) => {
  if (!m) return "";
  const [y, mo] = m.split("-");
  return new Date(Number(y), Number(mo) - 1).toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
};

const ChartCard = ({ title, subtitle, children, className = "" }) => (
  <div className={`card-soft p-5 ${className}`}>
    <h3 className="font-semibold">{title}</h3>
    {subtitle && <p className="text-xs text-base-content/60">{subtitle}</p>}
    <div className="mt-4 h-72">{children}</div>
  </div>
);

const Empty = () => (
  <div className="grid h-full place-items-center rounded-xl bg-base-200 text-sm text-base-content/60">No data yet</div>
);

const Analytics = () => {
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => (await axiosSecure.get("/admin/stats")).data,
  });

  const { data: payments } = useQuery({
    queryKey: ["admin-payments", page],
    placeholderData: keepPreviousData,
    queryFn: async () => (await axiosSecure.get("/admin/payments", { params: { page, limit: 8 } })).data,
  });

  if (isLoading) return <LoadingSpinner />;
  const t = data?.totals || {};
  const monthly = (data?.monthlyRevenue || []).map((m) => ({ ...m, label: monthLabel(m.month) }));
  const demand = data?.serviceDemand || [];
  const categories = (data?.categoryDemand || []).map((c) => ({ ...c, label: capitalize(c.category || "other") }));
  const statuses = (data?.statusBreakdown || []).map((s) => ({ ...s, label: capitalize((s.status || "").replace("-", " ")) }));

  return (
    <div className="space-y-6">
      <PageHeader title="Revenue & Analytics" subtitle="Revenue, service demand and booking trends." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiDollarSign} label="Total revenue" value={formatBDT(t.revenue)} tone="success" />
        <StatCard icon={FiShoppingBag} label="Paid orders" value={t.paidOrders || 0} />
        <StatCard icon={FiCalendar} label="All bookings" value={t.bookings || 0} tone="secondary" />
        <StatCard
          icon={FiLayers}
          label="Avg. order value"
          value={formatBDT(t.paidOrders ? t.revenue / t.paidOrders : 0)}
          tone="accent"
        />
      </div>

      <ChartCard title="Monthly revenue" subtitle="Total payments received per month (BDT)">
        {monthly.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthly} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={PRIMARY} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={PRIMARY} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
              <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={(v) => `৳${v >= 1000 ? `${Math.round(v / 1000)}k` : v}`} width={56} />
              <Tooltip {...tooltipStyle} cursor={{ stroke: PRIMARY, strokeDasharray: "3 3" }} formatter={(v) => [formatBDT(v), "Revenue"]} />
              <Area type="monotone" dataKey="revenue" stroke={PRIMARY} strokeWidth={2} fill="url(#rev)" activeDot={{ r: 5, strokeWidth: 2, stroke: "#fffaf3" }} />
            </AreaChart>
          </ResponsiveContainer>
        ) : <Empty />}
      </ChartCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Service demand" subtitle="Number of bookings per service (histogram)">
          {demand.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demand} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barCategoryGap={6}>
                <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="service" tick={{ ...AXIS, fontSize: 10 }} axisLine={false} tickLine={false} interval={0} angle={-25} textAnchor="end" height={70} tickFormatter={(v) => (v?.length > 16 ? `${v.slice(0, 15)}…` : v)} />
                <YAxis allowDecimals={false} tick={AXIS} axisLine={false} tickLine={false} width={32} />
                <Tooltip {...tooltipStyle} formatter={(v) => [v, "Bookings"]} />
                <Bar dataKey="count" fill={PRIMARY} radius={[4, 4, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          ) : <Empty />}
        </ChartCard>

        <ChartCard title="Demand by category" subtitle="Bookings per service category">
          {categories.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categories} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }} barCategoryGap={6}>
                <CartesianGrid stroke={GRID} strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} tick={AXIS} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="label" tick={AXIS} axisLine={false} tickLine={false} width={72} />
                <Tooltip {...tooltipStyle} formatter={(v) => [v, "Bookings"]} />
                <Bar dataKey="count" fill={SECONDARY} radius={[0, 4, 4, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          ) : <Empty />}
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <ChartCard title="Bookings by status" className="xl:col-span-1">
          {statuses.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statuses} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" tick={{ ...AXIS, fontSize: 10 }} axisLine={false} tickLine={false} interval={0} />
                <YAxis allowDecimals={false} tick={AXIS} axisLine={false} tickLine={false} width={28} />
                <Tooltip {...tooltipStyle} formatter={(v) => [v, "Bookings"]} />
                <Bar dataKey="count" fill={SECONDARY} radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          ) : <Empty />}
        </ChartCard>

        <div className="card-soft p-5 xl:col-span-2">
          <h3 className="font-semibold">Recent transactions</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="table table-sm">
              <thead>
                <tr><th>Customer</th><th>Service</th><th>Amount</th><th>Paid</th></tr>
              </thead>
              <tbody>
                {(payments?.items || []).map((p) => (
                  <tr key={p._id}>
                    <td className="text-xs">{p.userEmail}</td>
                    <td>{p.serviceName}</td>
                    <td className="font-semibold">{formatBDT(p.amount)}</td>
                    <td className="whitespace-nowrap text-xs">{formatDateTime(p.paidAt)}</td>
                  </tr>
                ))}
                {!payments?.items?.length && (
                  <tr><td colSpan={4} className="text-center text-sm text-base-content/60">No transactions yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <Pagination page={page} pages={payments?.pages} onChange={setPage} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
