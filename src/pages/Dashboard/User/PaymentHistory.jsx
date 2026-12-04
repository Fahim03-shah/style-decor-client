import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { FiFileText, FiPrinter, FiX } from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import Logo from "../../../components/shared/Logo";
import { formatBDT, formatDate, formatDateTime } from "../../../utils/format";

const Receipt = ({ payment, user, onClose }) => (
  <dialog className="modal modal-open">
    <div className="modal-box max-w-md">
      <div className="no-print mb-2 flex justify-end gap-2">
        <button className="btn btn-sm btn-outline" onClick={() => window.print()}><FiPrinter /> Print</button>
        <button className="btn btn-sm btn-ghost btn-circle" onClick={onClose} aria-label="Close"><FiX /></button>
      </div>
      <div id="receipt" className="space-y-4">
        <div className="flex items-center justify-between">
          <Logo />
          <span className="badge badge-success">PAID</span>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Payment receipt</h3>
          <p className="text-xs text-base-content/60">{formatDateTime(payment.paidAt)}</p>
        </div>
        <div className="space-y-2 rounded-xl bg-base-200 p-4 text-sm">
          <div className="flex justify-between"><span>Billed to</span><span className="font-medium">{payment.userName || user?.displayName}</span></div>
          <div className="flex justify-between"><span>Email</span><span>{payment.userEmail}</span></div>
          <div className="flex justify-between"><span>Service</span><span className="text-right font-medium">{payment.serviceName}</span></div>
          <div className="flex justify-between"><span>Mode</span><span className="capitalize">{payment.serviceMode}</span></div>
          <div className="flex justify-between"><span>Event date</span><span>{formatDate(payment.bookingDate)}</span></div>
          <div className="flex justify-between"><span>Method</span><span>{payment.paymentMethod}</span></div>
          <div className="flex justify-between gap-3"><span>Transaction ID</span><span className="break-all text-right font-mono text-xs">{payment.transactionId}</span></div>
        </div>
        <div className="flex items-center justify-between border-t border-dashed border-base-300 pt-4">
          <span className="font-semibold">Total paid</span>
          <span className="font-display text-2xl font-semibold text-primary">{formatBDT(payment.amount)}</span>
        </div>
        <p className="text-center text-xs text-base-content/50">Thank you for choosing StyleDecor.</p>
      </div>
    </div>
    <div className="modal-backdrop no-print" onClick={onClose} />
  </dialog>
);

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const [receipt, setReceipt] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["my-payments", page],
    placeholderData: keepPreviousData,
    queryFn: async () => (await axiosSecure.get("/payments/my", { params: { page, limit: 10 } })).data,
  });

  return (
    <div>
      <PageHeader title="Payment History" subtitle="All your transactions and receipts." />
      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState title="No payments yet" message="Payments you make for bookings will appear here." />
      ) : (
        <div className="card-soft overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Transaction</th>
                <th>Paid on</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data.items.map((p, i) => (
                <tr key={p._id} className="hover:bg-base-200/60">
                  <td>{(page - 1) * 10 + i + 1}</td>
                  <td>
                    <p className="font-medium">{p.serviceName}</p>
                    <p className="text-xs capitalize text-base-content/60">{p.serviceMode}</p>
                  </td>
                  <td className="font-semibold text-primary">{formatBDT(p.amount)}</td>
                  <td className="max-w-40 truncate font-mono text-xs">{p.transactionId}</td>
                  <td className="whitespace-nowrap">{formatDateTime(p.paidAt)}</td>
                  <td>
                    <button className="btn btn-ghost btn-xs" onClick={() => setReceipt(p)}><FiFileText /> Receipt</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
      {receipt && <Receipt payment={receipt} user={user} onClose={() => setReceipt(null)} />}
    </div>
  );
};

export default PaymentHistory;
