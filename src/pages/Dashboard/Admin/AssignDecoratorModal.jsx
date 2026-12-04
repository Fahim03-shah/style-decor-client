import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiX, FiSearch } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useDebounce from "../../../hooks/useDebounce";
import Rating from "../../../components/shared/Rating";
import { errorMessage, formatDate } from "../../../utils/format";

const AssignDecoratorModal = ({ booking, onClose }) => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");
  const debounced = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["assign-decorators", debounced],
    queryFn: async () =>
      (await axiosSecure.get("/admin/decorators", { params: { status: "active", search: debounced, limit: 50 } })).data,
  });

  const mutation = useMutation({
    mutationFn: async () =>
      (await axiosSecure.patch(`/admin/bookings/${booking._id}/assign`, { decoratorEmail: selected })).data,
    onSuccess: () => {
      toast.success("Decorator assigned");
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      onClose();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const category = booking.serviceCategory?.toLowerCase();
  const decorators = [...(data?.items || [])].sort((a, b) => {
    const match = (d) => (d.specialties || []).some((s) => s.toLowerCase().includes(category)) ? 1 : 0;
    return match(b) - match(a) || (b.rating || 0) - (a.rating || 0);
  });

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">Assign decorator</h3>
            <p className="text-sm text-base-content/60">
              {booking.serviceName} · {formatDate(booking.bookingDate)} · {booking.timeSlot}
            </p>
          </div>
          <button className="btn btn-ghost btn-circle btn-sm" onClick={onClose} aria-label="Close"><FiX /></button>
        </div>
        <label className="input mb-4 w-full">
          <FiSearch className="text-base-content/50" />
          <input placeholder="Search by name or specialty" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        {isLoading ? (
          <div className="flex justify-center py-10"><span className="loading loading-spinner text-primary" /></div>
        ) : !decorators.length ? (
          <p className="rounded-xl bg-base-200 p-4 text-sm">No active decorators. Add one from Manage Decorators.</p>
        ) : (
          <ul className="max-h-80 space-y-2 overflow-y-auto pr-1">
            {decorators.map((d) => (
              <li key={d._id}>
                <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${selected === d.email ? "border-primary bg-primary/5" : "border-base-300"}`}>
                  <input type="radio" name="decorator" className="radio radio-primary radio-sm" checked={selected === d.email} onChange={() => setSelected(d.email)} />
                  <div className="avatar">
                    <div className="w-10 rounded-full">
                      <img src={d.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}`} alt="" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{d.name}</p>
                    <p className="truncate text-xs text-base-content/60">{(d.specialties || []).join(", ") || "General"}</p>
                  </div>
                  <Rating value={d.rating || 4.5} />
                </label>
              </li>
            ))}
          </ul>
        )}
        <div className="modal-action">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={!selected || mutation.isPending} onClick={() => mutation.mutate()}>
            {mutation.isPending && <span className="loading loading-spinner loading-sm" />} Assign
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
};

export default AssignDecoratorModal;
