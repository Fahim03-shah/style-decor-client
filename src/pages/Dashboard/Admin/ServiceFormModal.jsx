import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import uploadImage from "../../../utils/uploadImage";
import { CATEGORIES, UNITS } from "../../../utils/constants";
import { capitalize, errorMessage } from "../../../utils/format";

const ServiceFormModal = ({ service, onClose }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const isEdit = !!service;
  const [uploading, setUploading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      service_name: service?.service_name || "",
      cost: service?.cost || "",
      unit: service?.unit || UNITS[0],
      service_category: service?.service_category || CATEGORIES[0],
      description: service?.description || "",
      duration: service?.duration || "",
      features: service?.features?.join(", ") || "",
      imageUrl: service?.image || "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (body) =>
      isEdit
        ? (await axiosSecure.patch(`/services/${service._id}`, body)).data
        : (await axiosSecure.post("/services", body)).data,
    onSuccess: () => {
      toast.success(isEdit ? "Service updated" : "Service created");
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      queryClient.invalidateQueries({ queryKey: ["services"] });
      onClose();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const onSubmit = async (form) => {
    try {
      setUploading(true);
      const image = form.imageFile?.[0] ? await uploadImage(form.imageFile[0]) : form.imageUrl;
      setUploading(false);
      mutation.mutate({
        service_name: form.service_name,
        cost: Number(form.cost),
        unit: form.unit,
        service_category: form.service_category,
        description: form.description,
        duration: form.duration,
        features: form.features.split(",").map((f) => f.trim()).filter(Boolean),
        image,
      });
    } catch (err) {
      setUploading(false);
      toast.error(errorMessage(err, "Image upload failed"));
    }
  };

  const busy = uploading || mutation.isPending;

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle">
      <div className="modal-box max-w-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{isEdit ? "Edit service" : "Create decoration service / package"}</h3>
          <button className="btn btn-ghost btn-circle btn-sm" onClick={onClose} aria-label="Close"><FiX /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Service name *</legend>
            <input className={`input w-full ${errors.service_name ? "input-error" : ""}`} {...register("service_name", { required: true })} />
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-3">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Cost (BDT) *</legend>
              <input type="number" min="1" className={`input w-full ${errors.cost ? "input-error" : ""}`} {...register("cost", { required: true, min: 1 })} />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Unit *</legend>
              <select className="select w-full" {...register("unit", { required: true })}>
                {UNITS.map((u) => <option key={u}>{u}</option>)}
              </select>
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Category *</legend>
              <select className="select w-full" {...register("service_category", { required: true })}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{capitalize(c)}</option>)}
              </select>
            </fieldset>
          </div>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Description *</legend>
            <textarea rows={3} className={`textarea w-full ${errors.description ? "textarea-error" : ""}`} {...register("description", { required: true })} />
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Duration</legend>
              <input className="input w-full" placeholder="e.g. 1 day setup" {...register("duration")} />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Features (comma separated)</legend>
              <input className="input w-full" placeholder="Fairy lights, Floral arch" {...register("features")} />
            </fieldset>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">Upload image</legend>
              <input type="file" accept="image/*" className="file-input w-full" {...register("imageFile")} />
            </fieldset>
            <fieldset className="fieldset py-0">
              <legend className="fieldset-legend">…or image URL</legend>
              <input className="input w-full" placeholder="https://" {...register("imageUrl")} />
            </fieldset>
          </div>
          <fieldset className="fieldset py-0">
            <legend className="fieldset-legend">Created by</legend>
            <input className="input w-full" value={service?.createdByEmail || user?.email} readOnly />
          </fieldset>
          <div className="modal-action">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={busy}>
              {busy && <span className="loading loading-spinner loading-sm" />} {isEdit ? "Save changes" : "Create service"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  );
};

export default ServiceFormModal;
