import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { FiSearch, FiUserPlus } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useDebounce from "../../../hooks/useDebounce";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import StatusBadge, { PaymentBadge } from "../../../components/shared/StatusBadge";
import AssignDecoratorModal from "./AssignDecoratorModal";
import { formatBDT, formatDate } from "../../../utils/format";

const ManageBookings = () => {
  const axiosSecure = useAxiosSecure();
  const [filters, setFilters] = useState({ search: "", status: "all", paymentStatus: "all", serviceMode: "all", sort: "newest" });
  const [page, setPage] = useState(1);
  const [assigning, setAssigning] = useState(null);
  const search = useDebounce(filters.search);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["admin-bookings", { ...filters, search }, page],
    placeholderData: keepPreviousData,
    queryFn: async () =>
      (await axiosSecure.get("/admin/bookings", { params: { ...filters, search, page, limit: 10 } })).data,
  });

  const set = (k, v) => {
    setFilters((f) => ({ ...f, [k]: v }));
    setPage(1);
  };

  return (
    <div>
      <PageHeader title="Manage Bookings" subtitle="Check payments and assign decorators to paid bookings." />

      <div className="card-soft mb-4 grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="input input-sm w-full xl:col-span-1">
          <FiSearch className="text-base-content/50" />
          <input placeholder="Customer, service, location" value={filters.search} onChange={(e) => set("search", e.target.value)} />
        </label>
        <select className="select select-sm w-full" value={filters.paymentStatus} onChange={(e) => set("paymentStatus", e.target.value)}>
          <option value="all">All payments</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
        <select className="select select-sm w-full" value={filters.status} onChange={(e) => set("status", e.target.value)}>
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed (needs decorator)</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select className="select select-sm w-full" value={filters.serviceMode} onChange={(e) => set("serviceMode", e.target.value)}>
          <option value="all">All modes</option>
          <option value="on-site">On-site</option>
          <option value="consultation">Consultation</option>
        </select>
        <select className="select select-sm w-full" value={filters.sort} onChange={(e) => set("sort", e.target.value)}>
          <option value="newest">Newest</option>
          <option value="date_asc">Event date ↑</option>
          <option value="date_desc">Event date ↓</option>
          <option value="status">Status</option>
        </select>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState title="No bookings found" />
      ) : (
        <div className={`card-soft overflow-x-auto ${isFetching ? "opacity-70" : ""}`}>
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Service</th>
                <th>Schedule</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Decorator</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((b) => (
                <tr key={b._id} className="hover:bg-base-200/60">
                  <td>
                    <p className="font-medium">{b.userName || "—"}</p>
                    <p className="text-xs text-base-content/60">{b.userEmail}</p>
                  </td>
                  <td>
                    <p className="font-medium">{b.serviceName}</p>
                    <p className="text-xs capitalize text-base-content/60">{b.serviceMode} · {b.location}</p>
                  </td>
                  <td className="whitespace-nowrap text-sm">
                    {formatDate(b.bookingDate)}
                    <p className="text-xs text-base-content/60">{b.timeSlot}</p>
                  </td>
                  <td className="font-semibold">{formatBDT(b.totalCost)}</td>
                  <td><PaymentBadge status={b.paymentStatus} /></td>
                  <td>
                    <StatusBadge status={b.status} />
                    {b.projectStatus && <p className="mt-1 text-xs text-base-content/60">{b.projectStatus}</p>}
                  </td>
                  <td>
                    {b.decoratorName ? (
                      <span className="text-sm">{b.decoratorName}</span>
                    ) : b.paymentStatus === "paid" && b.status === "confirmed" ? (
                      <button className="btn btn-primary btn-xs" onClick={() => setAssigning(b)}>
                        <FiUserPlus /> Assign
                      </button>
                    ) : (
                      <span className="tooltip text-xs text-base-content/50" data-tip="Available after payment">
                        {b.status === "cancelled" ? "—" : "Awaiting payment"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
      {assigning && <AssignDecoratorModal booking={assigning} onClose={() => setAssigning(null)} />}
    </div>
  );
};

export default ManageBookings;
