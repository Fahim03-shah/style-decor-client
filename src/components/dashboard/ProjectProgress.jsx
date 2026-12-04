import { PROJECT_STEPS } from "../../utils/constants";

/** Horizontal stepper for the on-site project workflow. */
const ProjectProgress = ({ current, compact = false }) => {
  const index = PROJECT_STEPS.indexOf(current);
  return (
    <ul className={`steps steps-horizontal w-full ${compact ? "text-[10px]" : "text-xs"}`}>
      {PROJECT_STEPS.map((step, i) => (
        <li key={step} data-content={i <= index ? "✓" : i + 1} className={`step ${i <= index ? "step-primary" : ""}`}>
          {!compact && <span className="px-1">{step}</span>}
        </li>
      ))}
    </ul>
  );
};

export default ProjectProgress;
