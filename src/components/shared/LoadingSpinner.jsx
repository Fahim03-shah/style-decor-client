import Logo from "./Logo";

const LoadingSpinner = ({ fullScreen = false, label = "Loading" }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-base-100">
        <Logo />
        <span className="loading loading-dots loading-lg text-primary" />
        <p className="text-sm text-base-content/60">{label}…</p>
      </div>
    );
  }
  return (
    <div className="flex min-h-[40vh] w-full items-center justify-center" role="status" aria-label={label}>
      <span className="loading loading-spinner loading-lg text-primary" />
    </div>
  );
};

export default LoadingSpinner;
