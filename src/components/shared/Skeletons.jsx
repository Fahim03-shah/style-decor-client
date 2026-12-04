export const CardSkeleton = () => (
  <div className="card-soft overflow-hidden">
    <div className="skeleton h-52 w-full rounded-none" />
    <div className="space-y-3 p-5">
      <div className="skeleton h-4 w-24" />
      <div className="skeleton h-6 w-3/4" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-10 w-full" />
    </div>
  </div>
);

export const CardGridSkeleton = ({ count = 6, cols = "sm:grid-cols-2 lg:grid-cols-3" }) => (
  <div className={`grid grid-cols-1 gap-6 ${cols}`}>
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="card-soft space-y-3 p-5">
    <div className="skeleton h-8 w-full" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="skeleton h-12 w-full" />
    ))}
  </div>
);

export const DetailsSkeleton = () => (
  <div className="container-x grid gap-10 py-12 lg:grid-cols-2">
    <div className="skeleton h-96 w-full" />
    <div className="space-y-4">
      <div className="skeleton h-5 w-32" />
      <div className="skeleton h-10 w-3/4" />
      <div className="skeleton h-24 w-full" />
      <div className="skeleton h-12 w-48" />
    </div>
  </div>
);
