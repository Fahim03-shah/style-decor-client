import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiEdit2, FiMail, FiPhone, FiMapPin, FiCalendar, FiAward } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import PageHeader from "../../components/dashboard/PageHeader";
import Rating from "../../components/shared/Rating";
import uploadImage from "../../utils/uploadImage";
import { errorMessage, formatDate } from "../../utils/format";

const Profile = () => {
  const { user, updateUserProfile } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.email],
    queryFn: async () => (await axiosSecure.get("/users/profile")).data,
  });

  const { register, handleSubmit, reset } = useForm();

  const mutation = useMutation({
    mutationFn: async (form) => {
      const photoURL = form.photo?.[0] ? await uploadImage(form.photo[0]) : profile.photoURL;
      await axiosSecure.patch("/users/profile", { name: form.name, phone: form.phone, address: form.address, photoURL });
      await updateUserProfile({ displayName: form.name, photoURL });
    },
    onSuccess: () => {
      toast.success("Profile updated");
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setEditing(false);
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  if (isLoading) return <LoadingSpinner />;

  const startEdit = () => {
    reset({ name: profile?.name || user?.displayName, phone: profile?.phone || "", address: profile?.address || "" });
    setEditing(true);
  };

  const photo = user?.photoURL || profile?.photoURL;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="My Profile" subtitle="Manage your personal information." />
      <div className="card-soft overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-primary to-secondary" />
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="avatar">
              <div className="w-24 rounded-full ring-4 ring-base-100">
                <img src={photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || "U")}`} alt="" referrerPolicy="no-referrer" />
              </div>
            </div>
            {!editing && (
              <button className="btn btn-outline btn-sm" onClick={startEdit}><FiEdit2 /> Edit profile</button>
            )}
          </div>

          {!editing ? (
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-semibold">{profile?.name || user?.displayName}</h2>
                <span className="badge badge-accent capitalize">{profile?.role || "user"}</span>
                {profile?.role === "decorator" && (
                  <span className={`badge ${profile.decoratorStatus === "active" ? "badge-success" : "badge-error"} badge-soft capitalize`}>
                    {profile.decoratorStatus}
                  </span>
                )}
              </div>
              <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <li className="flex items-center gap-2"><FiMail className="text-primary" /> {profile?.email}</li>
                <li className="flex items-center gap-2"><FiPhone className="text-primary" /> {profile?.phone || "No phone added"}</li>
                <li className="flex items-center gap-2"><FiMapPin className="text-primary" /> {profile?.address || profile?.district || "No address added"}</li>
                <li className="flex items-center gap-2"><FiCalendar className="text-primary" /> Joined {formatDate(profile?.createdAt)}</li>
              </ul>
              {profile?.role === "decorator" && (
                <div className="mt-6 rounded-xl bg-base-200 p-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <Rating value={profile.rating || 4.5} />
                    <span className="flex items-center gap-1 text-sm"><FiAward /> {profile.experience || 0} years experience</span>
                    <span className="text-sm">{profile.completedProjects || 0} completed projects</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(profile.specialties || []).map((s) => <span key={s} className="badge badge-secondary badge-soft">{s}</span>)}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit((f) => mutation.mutate(f))} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <fieldset className="fieldset py-0">
                  <legend className="fieldset-legend">Name</legend>
                  <input className="input w-full" {...register("name", { required: true })} />
                </fieldset>
                <fieldset className="fieldset py-0">
                  <legend className="fieldset-legend">Phone</legend>
                  <input className="input w-full" {...register("phone")} />
                </fieldset>
              </div>
              <fieldset className="fieldset py-0">
                <legend className="fieldset-legend">Address</legend>
                <input className="input w-full" {...register("address")} />
              </fieldset>
              <fieldset className="fieldset py-0">
                <legend className="fieldset-legend">New profile photo</legend>
                <input type="file" accept="image/*" className="file-input w-full" {...register("photo")} />
              </fieldset>
              <div className="flex gap-2">
                <button className="btn btn-primary" disabled={mutation.isPending}>
                  {mutation.isPending && <span className="loading loading-spinner loading-sm" />} Save changes
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
