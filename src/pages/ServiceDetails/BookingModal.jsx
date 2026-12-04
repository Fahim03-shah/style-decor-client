import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { FiX, FiMapPin, FiHome, FiTruck } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import SlotPicker from "../../components/booking/SlotPicker";
import { errorMessage, formatBDT, localISODate } from "../../utils/format";

const BookingModal = ({ service, onClose }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [timeSlot, setTimeSlot] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { serviceMode: "on-site", quantity: 1, bookingDate: "", location: "", phone: "", notes: "" },
  });

  const dateField = register("bookingDate", { required: "Choose a date" });
  const quantity = Math.max(Number(watch("quantity")) || 1, 1);
  const bookingDate = watch("bookingDate");
  const serviceMode = watch("serviceMode");
  const total = service.cost * quantity;
  const minDate = localISODate(new Date(Date.now() + 24 * 60 * 60 * 1000)); // from tomorrow

  const mutation = useMutation({
    mutationFn: async (payload) => (await axiosSecure.post("/bookings", payload)).data,
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["availability"] });
      toast.success("Booking created!");
      onClose();
      const res = await Swal.fire({
        icon: "success",
        title: "Booking placed",
        text: "Pay now to confirm your slot. Unpaid bookings are not assigned a decorator.",
        showCancelButton: true,
        confirmButtonText: "Pay now",
        cancelButtonText: "Later",
        confirmButtonColor: "#9a3b24",
      });
      navigate(res.isConfirmed ? `/payment/${data.insertedId}` : "/dashboard/my-bookings");
    },
    onError: (err) => toast.error(errorMessage(err, "Could not create booking")),
  });

  const onSubmit = (form) => {
    if (!timeSlot) return toast.error("Please choose a time slot");
    mutation.mutate({
      serviceId: service._id,
      userName: user.displayName,
      bookingDate: form.bookingDate,
      timeSlot,
      serviceMode: form.serviceMode,
      location: form.location,
      quantity: form.quantity,
      phone: form.phone,
      notes: form.notes,
    });
  };

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle" onCancel={onClose}>
      <div className="modal-box max-w-2xl p-0">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-base-300 bg-base-100 px-6 py-4">
          <div>
            <p className="eyebrow">Book service</p>
            <h3 className="text-xl font-semibold">{service.service_name}</h3>
          </div>
          <button className="btn btn-ghost btn-circle btn-sm" onClick={onClose} aria-label="Close"><FiX /></button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Your name</legend>
              <input className="input w-full" value={user?.displayName || ""} readOnly />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Email</legend>
              <input className="input w-full" value={user?.email || ""} readOnly />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Service</legend>
              <input className="input w-full" value={`${service.service_name} (${service.service_category})`} readOnly />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Rate</legend>
              <input className="input w-full" value={`${formatBDT(service.cost)} ${service.unit}`} readOnly />
            </fieldset>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Service mode</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { v: "on-site", label: "On-site decoration", icon: FiTruck },
                { v: "consultation", label: "In-studio consultation", icon: FiHome },
              ].map(({ v, label, icon: Icon }) => (
                <label
                  key={v}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${
                    serviceMode === v ? "border-primary bg-primary/5" : "border-base-300"
                  }`}
                >
                  <input type="radio" value={v} className="radio radio-primary radio-sm" {...register("serviceMode")} />
                  <Icon className="text-primary" /> {label}
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Booking date *</legend>
              <input
                type="date"
                min={minDate}
                className={`input w-full ${errors.bookingDate ? "input-error" : ""}`}
                {...dateField}
                onChange={(e) => {
                  dateField.onChange(e);
                  setTimeSlot("");
                }}
              />
              {errors.bookingDate && <p className="text-xs text-error">{errors.bookingDate.message}</p>}
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Quantity ({service.unit})</legend>
              <input
                type="number"
                min="1"
                className="input w-full"
                {...register("quantity", { required: true, min: 1 })}
              />
            </fieldset>
          </div>

          <SlotPicker date={bookingDate} value={timeSlot} onChange={setTimeSlot} />

          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">
              {serviceMode === "consultation" ? "Your area (for planning)" : "Venue location *"}
            </legend>
            <label className={`input w-full ${errors.location ? "input-error" : ""}`}>
              <FiMapPin className="text-base-content/50" />
              <input
                placeholder="House, road, area, district"
                className="grow"
                {...register("location", { required: "Location is required" })}
              />
            </label>
            {errors.location && <p className="text-xs text-error">{errors.location.message}</p>}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Phone</legend>
              <input
                className="input w-full"
                placeholder="01XXXXXXXXX"
                {...register("phone", { pattern: { value: /^(\+?88)?01[3-9]\d{8}$/, message: "Enter a valid BD number" } })}
              />
              {errors.phone && <p className="text-xs text-error">{errors.phone.message}</p>}
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Notes</legend>
              <input className="input w-full" placeholder="Theme, colors, guests…" {...register("notes")} />
            </fieldset>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-base-200 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-base-content/60">Estimated total</p>
              <p className="font-display text-2xl font-semibold text-primary">{formatBDT(total)}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={mutation.isPending}>
                {mutation.isPending && <span className="loading loading-spinner loading-sm" />}
                Confirm booking
              </button>
            </div>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
};

export default BookingModal;
