import { STATUS_BADGE } from "../../utils/constants";

const StatusBadge = ({ status }) => (
  <span className={`badge badge-sm whitespace-nowrap capitalize ${STATUS_BADGE[status] || "badge-ghost"}`}>
    {status?.replace("-", " ")}
  </span>
);

export const PaymentBadge = ({ status }) => (
  <span className={`badge badge-sm badge-soft whitespace-nowrap ${status === "paid" ? "badge-success" : "badge-warning"}`}>
    {status === "paid" ? "Paid" : "Unpaid"}
  </span>
);

export default StatusBadge;
