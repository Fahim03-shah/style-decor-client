import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { errorMessage, formatBDT } from "../../utils/format";

const PaymentSuccess = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [state, setState] = useState({ loading: true, payment: null, error: null });
  const called = useRef(false);

  useEffect(() => {
    if (!sessionId || called.current) return;
    called.current = true;
    axiosSecure
      .patch(`/payments/confirm?session_id=${sessionId}`)
      .then(({ data }) => {
        setState({ loading: false, payment: data.payment, error: null });
        queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
        queryClient.invalidateQueries({ queryKey: ["my-payments"] });
        toast.success("Payment successful!");
      })
      .catch((err) => setState({ loading: false, payment: null, error: errorMessage(err) }));
  }, [sessionId, axiosSecure, queryClient]);

  if (!sessionId) {
    return <p className="text-center">Missing payment session.</p>;
  }
  if (state.loading) return <LoadingSpinner label="Confirming payment" />;

  return (
    <div className="mx-auto max-w-lg">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card-soft p-8 text-center">
        {state.error ? (
          <>
            <FiAlertTriangle className="mx-auto text-6xl text-warning" />
            <h2 className="mt-4 text-2xl font-semibold">We couldn't confirm the payment</h2>
            <p className="mt-2 text-base-content/70">{state.error}</p>
          </>
        ) : (
          <>
            <FiCheckCircle className="mx-auto text-6xl text-success" />
            <h2 className="mt-4 text-2xl font-semibold">Payment successful</h2>
            <p className="mt-2 text-base-content/70">
              Your booking is confirmed. Our admin will assign a decorator shortly.
            </p>
            {state.payment && (
              <div className="mt-6 space-y-2 rounded-xl bg-base-200 p-4 text-left text-sm">
                <div className="flex justify-between"><span>Service</span><span className="font-medium">{state.payment.serviceName}</span></div>
                <div className="flex justify-between"><span>Amount</span><span className="font-medium">{formatBDT(state.payment.amount)}</span></div>
                <div className="flex justify-between gap-4"><span>Transaction</span><span className="truncate font-mono text-xs">{state.payment.transactionId}</span></div>
              </div>
            )}
          </>
        )}
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/dashboard/my-bookings" className="btn btn-primary">My bookings</Link>
          <Link to="/dashboard/payment-history" className="btn btn-outline">Receipts</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
