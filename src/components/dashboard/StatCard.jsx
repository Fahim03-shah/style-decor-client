const tones = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  accent: "bg-accent/20 text-accent-content",
  success: "bg-success/10 text-success",
};

const StatCard = ({ icon: Icon, label, value, hint, tone = "primary" }) => (
  <div className="card-soft flex items-center gap-4 p-5">
    <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl ${tones[tone]}`}>
      <Icon />
    </div>
    <div className="min-w-0">
      <p className="text-sm text-base-content/60">{label}</p>
      <p className="truncate font-display text-2xl font-semibold">{value}</p>
      {hint && <p className="text-xs text-base-content/50">{hint}</p>}
    </div>
  </div>
);

export default StatCard;
