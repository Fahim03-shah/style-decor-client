import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { SPECIALTIES } from "../../../utils/constants";
import { errorMessage } from "../../../utils/format";

/**
 * Create (make an existing user a decorator) or edit a decorator.
 * Pass `decorator` to edit, or `presetEmail` to create for a known user.
 */
const DecoratorFormModal = ({ decorator, presetEmail = "", onClose }) => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const isEdit = !!decorator;

  const [specialties, setSpecialties] = useState(decorator?.specialties || []);
  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: decorator?.email || presetEmail,
      experience: decorator?.experience ?? 1,
      phone: decorator?.phone || "",
      district: decorator?.district || "",
      bio: decorator?.bio || "",
      rating: decorator?.rating ?? 4.5,
    },
  });
  const toggle = (s) =>
    setSpecialties((list) => (list.includes(s) ? list.filter((x) => x !== s) : [...list, s]));

  const mutation = useMutation({
    mutationFn: async (body) =>
      isEdit
        ? (await axiosSecure.patch(`/admin/decorators/${decorator._id}`, body)).data
        : (await axiosSecure.post("/admin/decorators", body)).data,
    onSuccess: () => {
      toast.success(isEdit ? "Decorator updated" : "User is now a decorator");
      queryClient.invalidateQueries({ queryKey: ["admin-decorators"] });
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["decorators"] });
      onClose();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const onSubmit = (form) => {
    if (!specialties.length) return toast.error("Pick at least one specialty");
    mutation.mutate({ ...form, specialties });
  };

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle">
      <div className="modal-box max-w-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{isEdit ? `Edit ${decorator.name}` : "Add decorator"}</h3>
          <button className="btn btn-ghost btn-circle btn-sm" onClick={onClose} aria-label="Close"><FiX /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Registered user email</legend>
            <input type="email" className="input w-full" readOnly={isEdit || !!presetEmail} {...register("email", { required: true })} />
            {!isEdit && <p className="label text-xs">The person must have registered on StyleDecor first.</p>}
          </fieldset>
          <div>
            <p className="mb-2 text-sm font-semibold">Specialties</p>
            <div className="flex flex-wrap gap-2">
              {SPECIALTIES.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggle(s)}
                  className={`btn btn-xs rounded-full ${specialties.includes(s) ? "btn-secondary" : "btn-outline border-base-300"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Experience (yrs)</legend>
              <input type="number" min="0" className="input w-full" {...register("experience")} />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">District</legend>
              <input className="input w-full" {...register("district")} />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Rating</legend>
              <input type="number" step="0.1" min="0" max="5" className="input w-full" disabled={!isEdit} {...register("rating")} />
            </fieldset>
          </div>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Phone</legend>
            <input className="input w-full" {...register("phone")} />
          </fieldset>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Short bio</legend>
            <textarea rows={2} className="textarea w-full" {...register("bio")} />
          </fieldset>
          <div className="modal-action">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={mutation.isPending}>
              {mutation.isPending && <span className="loading loading-spinner loading-sm" />} {isEdit ? "Save" : "Make decorator"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
};

export default DecoratorFormModal;
