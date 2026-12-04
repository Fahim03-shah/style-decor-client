import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff, FiUser, FiMail, FiLock } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import AuthShell from "./AuthShell";
import SocialLogin from "./SocialLogin";
import uploadImage from "../../utils/uploadImage";
import { errorMessage } from "../../utils/format";

const Register = () => {
  const { register: createAccount, user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState("");
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (user && !loading && !submitting) return <Navigate to={from} replace />;

  const onSubmit = async ({ name, email, password, photo }) => {
    setSubmitting(true);
    try {
      const photoURL = photo?.[0] ? await uploadImage(photo[0]) : "";
      await createAccount({ name, email, password, photoURL });
      toast.success("Account created. Welcome!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(errorMessage(err, "Registration failed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Book consultations and decoration services in a few clicks."
      image="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=70"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="avatar">
            <div className="w-16 rounded-full bg-base-200 ring-2 ring-base-300">
              {preview ? <img src={preview} alt="Preview" /> : <FiUser className="m-auto mt-4 text-3xl text-base-content/40" />}
            </div>
          </div>
          <fieldset className="fieldset flex-1 py-0">
            <legend className="fieldset-legend">Profile photo</legend>
            <input
              type="file"
              accept="image/*"
              className="file-input file-input-sm w-full"
              {...register("photo", {
                onChange: (e) => {
                  const f = e.target.files?.[0];
                  setPreview(f ? URL.createObjectURL(f) : "");
                },
              })}
            />
          </fieldset>
        </div>
        <fieldset className="fieldset py-0">
          <legend className="fieldset-legend">Full name</legend>
          <label className={`input w-full ${errors.name ? "input-error" : ""}`}>
            <FiUser className="text-base-content/50" />
            <input placeholder="Your name" className="grow" {...register("name", { required: "Name is required" })} />
          </label>
          {errors.name && <p className="text-xs text-error">{errors.name.message}</p>}
        </fieldset>
        <fieldset className="fieldset py-0">
          <legend className="fieldset-legend">Email</legend>
          <label className={`input w-full ${errors.email ? "input-error" : ""}`}>
            <FiMail className="text-base-content/50" />
            <input type="email" placeholder="you@example.com" className="grow" {...register("email", { required: "Email is required" })} />
          </label>
          {errors.email && <p className="text-xs text-error">{errors.email.message}</p>}
        </fieldset>
        <fieldset className="fieldset py-0">
          <legend className="fieldset-legend">Password</legend>
          <label className={`input w-full ${errors.password ? "input-error" : ""}`}>
            <FiLock className="text-base-content/50" />
            <input
              type={show ? "text" : "password"}
              placeholder="At least 6 characters"
              className="grow"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
                validate: {
                  upper: (v) => /[A-Z]/.test(v) || "Include at least one uppercase letter",
                  lower: (v) => /[a-z]/.test(v) || "Include at least one lowercase letter",
                },
              })}
            />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label="Toggle password">
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </label>
          {errors.password && <p className="text-xs text-error">{errors.password.message}</p>}
        </fieldset>
        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
          {submitting && <span className="loading loading-spinner loading-sm" />} Create account
        </button>
      </form>
      <SocialLogin onSuccess={() => navigate(from, { replace: true })} />
      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="link link-primary font-semibold">Log in</Link>
      </p>
    </AuthShell>
  );
};

export default Register;
