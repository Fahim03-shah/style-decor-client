import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff, FiMail, FiLock } from "react-icons/fi";
import useAuth from "../../hooks/useAuth";
import AuthShell from "./AuthShell";
import SocialLogin from "./SocialLogin";
import { errorMessage } from "../../utils/format";

const Login = () => {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (user && !loading && !submitting) return <Navigate to={from} replace />;

  const onSubmit = async ({ email, password }) => {
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(errorMessage(err, "Invalid email or password"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to book services and track your decoration projects."
      image="https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=70"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            <input type={show ? "text" : "password"} placeholder="••••••" className="grow" {...register("password", { required: "Password is required" })} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label="Toggle password">
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </label>
          {errors.password && <p className="text-xs text-error">{errors.password.message}</p>}
        </fieldset>
        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
          {submitting && <span className="loading loading-spinner loading-sm" />} Log in
        </button>
      </form>
      <SocialLogin onSuccess={() => navigate(from, { replace: true })} />
      <p className="mt-6 text-center text-sm">
        New to StyleDecor?{" "}
        <Link to="/register" state={location.state} className="link link-primary font-semibold">Create an account</Link>
      </p>
    </AuthShell>
  );
};

export default Login;
