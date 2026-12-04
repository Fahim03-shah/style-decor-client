import { useState } from "react";
import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { FiCalendar, FiClock, FiMapPin, FiEdit2, FiXCircle, FiCreditCard, FiUser } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import StatusBadge, { PaymentBadge } from "../../../components/shared/StatusBadge";
import ProjectProgress from "../../../components/dashboard/ProjectProgress";
import EditBookingModal from "./EditBookingModal";
import { errorMessage, formatBDT, formatDate } from "../../../utils/format";

const MyBookings = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["my-bookings", status, sort, page],
    placeholderData: keepPreviousData,
    queryFn: async () => (await axiosSecure.get("/bookings/my", { params: { status, sort, page, limit: 6 } })).data,
  });

  const cancelMutation = useMutation({
    mutationFn: async ({ id, reason }) => (await axiosSecure.patch(`/bookings/${id}/cancel`, { reason })).data,
    onSuccess: () => {
      toast.success("Booking cancelled");
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const handleCancel = async (booking) => {
    const res = await Swal.fire({
      title: "Cancel this booking?",
      text:
        booking.paymentStatus === "paid"
          ? "You've already paid. A refund request will be raised for the admin team."
          : "This can't be undone.",
      input: "text",
      inputPlaceholder: "Reason (optional)",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it",
      confirmButtonColor: "#c53030",
      cancelButtonText: "Keep booking",
    });
    if (res.isConfirmed) cancelMutation.mutate({ id: booking._id, reason: res.value });
  };

  return (
    <div>
      <PageHeader
        title="My Bookings"
        subtitle="Update, cancel, pay for and track your decoration bookings."
        action={
          <div className="flex flex-wrap gap-2">
            <select className="select select-sm" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select className="select select-sm" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
              <option value="newest">Newest first</option>
              <option value="date_asc">Event date ↑</option>
              <option value="date_desc">Event date ↓</option>
              <option value="status">Status</option>
            </select>
          </div>
        }
      />

      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState
          title="No bookings found"
          message="Book a decoration service or consultation to see it here."
          action={<Link to="/services" className="btn btn-primary btn-sm">Browse services</Link>}
        />
      ) : (
        <div className={`grid gap-4 transition-opacity ${isFetching ? "opacity-60" : ""}`}>
          {data.items.map((b) => {
            const editable = b.status === "pending" && b.paymentStatus === "unpaid";
            const cancellable = ["pending", "confirmed"].includes(b.status);
            return (
              <article key={b._id} className="card-soft p-5">
                <div className="flex flex-col gap-4 md:flex-row">
                  {b.serviceImage && <img src={b.serviceImage} alt="" className="h-28 w-full rounded-xl object-cover md:w-36" />}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold">{b.serviceName}</h3>
                      <StatusBadge status={b.status} />
                      <PaymentBadge status={b.paymentStatus} />
                      <span className="badge badge-ghost badge-sm capitalize">{b.serviceMode}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-base-content/70">
                      <span className="flex items-center gap-1"><FiCalendar /> {formatDate(b.bookingDate)}</span>
                      <span className="flex items-center gap-1"><FiClock /> {b.timeSlot}</span>
                      <span className="flex items-center gap-1"><FiMapPin /> {b.location}</span>
                      {b.decoratorName && <span className="flex items-center gap-1"><FiUser /> {b.decoratorName}</span>}
                    </div>
                    <p className="text-sm">
                      {b.quantity} × {formatBDT(b.unitCost)} ({b.unit}) ={" "}
                      <span className="font-semibold text-primary">{formatBDT(b.totalCost)}</span>
                    </p>
                    {b.refundStatus === "requested" && <p className="text-xs text-warning">Refund requested</p>}
                  </div>
                  <div className="flex flex-row flex-wrap gap-2 md:w-40 md:flex-col">
                    {b.paymentStatus === "unpaid" && b.status !== "cancelled" && (
                      <Link to={`/payment/${b._id}`} className="btn btn-primary btn-sm"><FiCreditCard /> Pay now</Link>
                    )}
                    {editable && (
                      <button className="btn btn-outline btn-sm" onClick={() => setEditing(b)}><FiEdit2 /> Update</button>
                    )}
                    {cancellable && (
                      <button
                        className="btn btn-ghost btn-sm text-error"
                        onClick={() => handleCancel(b)}
                        disabled={cancelMutation.isPending}
                      >
                        <FiXCircle /> Cancel
                      </button>
                    )}
                  </div>
                </div>
                {b.projectStatus && (
                  <div className="mt-4 overflow-x-auto border-t border-base-300 pt-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-base-content/50">
                      Project status: <span className="text-secondary">{b.projectStatus}</span>
                    </p>
                    <ProjectProgress current={b.projectStatus} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
      {editing && <EditBookingModal booking={editing} onClose={() => setEditing(null)} />}
    </div>
  );
};

export default MyBookings;
