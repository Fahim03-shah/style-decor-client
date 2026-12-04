import { FiInbox } from "react-icons/fi";

const EmptyState = ({ title = "Nothing here yet", message, action }) => (
  <div className="card-soft flex flex-col items-center gap-3 px-6 py-14 text-center">
    <div className="grid h-14 w-14 place-items-center rounded-full bg-base-200 text-2xl text-primary">
      <FiInbox />
    </div>
    <h3 className="text-xl font-semibold">{title}</h3>
    {message && <p className="max-w-md text-base-content/70">{message}</p>}
    {action}
  </div>
);

export default EmptyState;
