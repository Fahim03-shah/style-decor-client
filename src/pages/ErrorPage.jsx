import { Link, useRouteError } from "react-router";
import { motion } from "framer-motion";
import Logo from "../components/shared/Logo";

const ErrorPage = () => {
  const error = useRouteError();
  const is404 = !error || error?.status === 404;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-base-200 px-6 text-center">
      <Logo />
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="font-display text-8xl font-bold text-primary md:text-9xl"
      >
        {is404 ? "404" : "Oops"}
      </motion.h1>
      <h2 className="text-2xl font-semibold">{is404 ? "This page isn't decorated yet" : "Something went wrong"}</h2>
      <p className="max-w-md text-base-content/70">
        {is404
          ? "The page you're looking for doesn't exist or has been moved."
          : error?.statusText || error?.message || "An unexpected error occurred. Please try again."}
      </p>
      <div className="flex gap-3">
        <Link to="/" className="btn btn-primary">Back to Home</Link>
        <Link to="/services" className="btn btn-outline">Browse Services</Link>
      </div>
    </div>
  );
};

export default ErrorPage;
