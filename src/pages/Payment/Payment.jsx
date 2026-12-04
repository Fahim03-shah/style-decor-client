import { useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiLock, FiCalendar, FiClock, FiMapPin, FiShield } from "react-icons/fi";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { PaymentBadge } from "../../components/shared/StatusBadge";
import { errorMessage, formatBDT, formatDate } from "../../utils/format";

const Payment = () => {
  const { bookingId } = useParams();
  const [params] = useSearchParams();
  const axiosSecure = useAxiosSecure();

  const { data: booking, isLoading, isError } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: async () => (await axiosSecure.get(`/bookings/${bookingId}`)).data,
  });

  useEffect(() => {
    if (params.get("cancelled")) toast.error("Payment was cancelled. You can try again.");
  }, [params]);

  const checkout = useMutation({
    mutationFn: async () => (await axiosSecure.post("/payments/checkout-session", { bookingId })).data,
    onSuccess: (data) => {
      window.location.assign(data.url);
    },
    onError: (err) => toast.error(errorMessage(err, "Could not start payment")),
  });

  if (isLoading) return <LoadingSpinner />;
  if (isError || !booking) {
    return (
      <div className="container-x py-24 text-center">
        <h2 className="text-2xl font-semibold">Booking not found</h2>
        <Link to="/dashboard/my-bookings" className="btn btn-primary mt-6">My bookings</Link>
      </div>
    );
  }

  const paid = booking.paymentStatus === "paid";
  const cancelled = booking.status === "cancelled";

  return (
    <div className="container-x py-12">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow mb-2">Checkout</p>
        <h1 className="mb-8 text-3xl font-semibold md:text-4xl">Complete your payment</h1>
        <div className="grid gap-6 md:grid-cols-5">
          <div className="card-soft p-6 md:col-span-3">
            <div className="flex gap-4">
              {booking.serviceImage && (
                <img src={booking.serviceImage} alt="" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
              )}
              <div>
                <span className="badge badge-accent badge-sm capitalize">{booking.serviceCategory}</span>
                <h2 className="mt-1 text-xl font-semibold">{booking.serviceName}</h2>
                <p className="text-sm capitalize text-base-content/60">{booking.serviceMode} service</p>
              </div>
            </div>
            <div className="divider" />
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><FiCalendar className="text-primary" /> {formatDate(booking.bookingDate)}</li>
              <li className="flex items-center gap-3"><FiClock className="text-primary" /> {booking.timeSlot}</li>
              <li className="flex items-center gap-3"><FiMapPin className="text-primary" /> {booking.location}</li>
            </ul>
          </div>

          <div className="card-soft flex flex-col gap-4 p-6 md:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Order summary</h3>
              <PaymentBadge status={booking.paymentStatus} />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Rate</span><span>{formatBDT(booking.unitCost)} {booking.unit}</span></div>
              <div className="flex justify-between"><span>Quantity</span><span>× {booking.quantity}</span></div>
              <div className="divider my-1" />
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span><span className="text-primary">{formatBDT(booking.totalCost)}</span>
              </div>
            </div>
            {paid ? (
              <div className="alert alert-success alert-soft">This booking is already paid.</div>
            ) : cancelled ? (
              <div className="alert alert-error alert-soft">This booking was cancelled.</div>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={() => checkout.mutate()} disabled={checkout.isPending}>
                {checkout.isPending ? <span className="loading loading-spinner" /> : <FiLock />}
                Pay {formatBDT(booking.totalCost)} with Stripe
              </button>
            )}
            <p className="flex items-center gap-2 text-xs text-base-content/60">
              <FiShield /> Secure payment by Stripe. Test card: 4242 4242 4242 4242
            </p>
            <Link to="/dashboard/my-bookings" className="btn btn-ghost btn-sm">Back to my bookings</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
