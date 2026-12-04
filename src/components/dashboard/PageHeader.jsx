const PageHeader = ({ title, subtitle, action }) => (
  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-base-content/60">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default PageHeader;
