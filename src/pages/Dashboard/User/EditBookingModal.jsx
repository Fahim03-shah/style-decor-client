import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import SlotPicker from "../../../components/booking/SlotPicker";
import { errorMessage, formatBDT, localISODate } from "../../../utils/format";

const EditBookingModal = ({ booking, onClose }) => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [timeSlot, setTimeSlot] = useState(booking.timeSlot);
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      bookingDate: booking.bookingDate,
      location: booking.location,
      quantity: booking.quantity,
      phone: booking.phone,
      notes: booking.notes,
      serviceMode: booking.serviceMode,
    },
  });
  const dateField = register("bookingDate", { required: true });
  const date = watch("bookingDate");
  const quantity = Math.max(Number(watch("quantity")) || 1, 1);

  const mutation = useMutation({
    mutationFn: async (body) => (await axiosSecure.patch(`/bookings/${booking._id}`, body)).data,
    onSuccess: () => {
      toast.success("Booking updated");
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      onClose();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const onSubmit = (form) => {
    if (!timeSlot) return toast.error("Choose a time slot");
    mutation.mutate({ ...form, timeSlot });
  };

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle">
      <div className="modal-box max-w-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Update booking · {booking.serviceName}</h3>
          <button className="btn btn-ghost btn-circle btn-sm" onClick={onClose} aria-label="Close"><FiX /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Date</legend>
              <input
                type="date"
                min={localISODate(new Date(Date.now() + 86400000))}
                className="input w-full"
                {...dateField}
                onChange={(e) => { dateField.onChange(e); setTimeSlot(""); }}
              />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Quantity ({booking.unit})</legend>
              <input type="number" min="1" className="input w-full" {...register("quantity", { min: 1 })} />
            </fieldset>
          </div>
          <SlotPicker date={date} value={timeSlot} onChange={setTimeSlot} />
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Service mode</legend>
            <select className="select w-full" {...register("serviceMode")}>
              <option value="on-site">On-site decoration</option>
              <option value="consultation">In-studio consultation</option>
            </select>
          </fieldset>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Location</legend>
            <input className="input w-full" {...register("location", { required: true })} />
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Phone</legend>
              <input className="input w-full" {...register("phone")} />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Notes</legend>
              <input className="input w-full" {...register("notes")} />
            </fieldset>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-base-200 p-3">
            <span className="text-sm">New total</span>
            <span className="font-display text-xl font-semibold text-primary">{formatBDT(booking.unitCost * quantity)}</span>
          </div>
          <div className="modal-action mt-2">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={mutation.isPending}>
              {mutation.isPending && <span className="loading loading-spinner loading-sm" />} Save
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
};

export default EditBookingModal;
