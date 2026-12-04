const SectionTitle = ({ eyebrow, title, subtitle, center = true }) => (
  <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
    {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
    <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
    {subtitle && <p className="mt-4 text-base-content/70">{subtitle}</p>}
  </div>
);

export default SectionTitle;
