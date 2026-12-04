import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { FiSearch, FiSliders, FiX } from "react-icons/fi";
import axiosPublic from "../../api/axiosPublic";
import useDebounce from "../../hooks/useDebounce";
import ServiceCard from "../../components/cards/ServiceCard";
import Pagination from "../../components/shared/Pagination";
import EmptyState from "../../components/shared/EmptyState";
import { CardGridSkeleton } from "../../components/shared/Skeletons";
import { capitalize } from "../../utils/format";

const initialFilters = { search: "", category: "all", min: "", max: "", sort: "newest" };

const Services = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const search = useDebounce(filters.search);
  const min = useDebounce(filters.min);
  const max = useDebounce(filters.max);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await axiosPublic.get("/services/categories")).data,
  });

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["services", search, filters.category, min, max, filters.sort, page],
    placeholderData: keepPreviousData,
    queryFn: async () =>
      (
        await axiosPublic.get("/services", {
          params: { search, category: filters.category, min, max, sort: filters.sort, page, limit: 9 },
        })
      ).data,
  });

  const update = (key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  };

  const hasFilters = JSON.stringify(filters) !== JSON.stringify(initialFilters);

  return (
    <div>
      <section className="bg-base-200 py-14">
        <div className="container-x text-center">
          <p className="eyebrow mb-3">All services</p>
          <h1 className="text-4xl font-semibold md:text-5xl">Find the right decoration package</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base-content/70">
            Search by name, filter by occasion and set your budget range.
          </p>
          <label className="input input-lg mx-auto mt-8 flex w-full max-w-2xl items-center gap-2 rounded-full shadow-sm">
            <FiSearch className="text-base-content/50" />
            <input
              type="search"
              placeholder="Search services, e.g. wedding stage, lighting…"
              value={filters.search}
              onChange={(e) => update("search", e.target.value)}
              className="grow"
            />
          </label>
        </div>
      </section>

      <section className="container-x py-10">
        <div className="card-soft mb-8 flex flex-col gap-4 p-4 lg:flex-row lg:items-end">
          <div className="flex items-center gap-2 font-semibold text-base-content/70 lg:pb-2">
            <FiSliders /> Filters
          </div>
          <fieldset className="fieldset flex-1 py-0">
            <legend className="fieldset-legend">Service type</legend>
            <select className="select w-full" value={filters.category} onChange={(e) => update("category", e.target.value)}>
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{capitalize(c)}</option>
              ))}
            </select>
          </fieldset>
          <fieldset className="fieldset flex-1 py-0">
            <legend className="fieldset-legend">Budget range (BDT)</legend>
            <div className="flex items-center gap-2">
              <input type="number" min="0" placeholder="Min" className="input w-full" value={filters.min} onChange={(e) => update("min", e.target.value)} />
              <span>–</span>
              <input type="number" min="0" placeholder="Max" className="input w-full" value={filters.max} onChange={(e) => update("max", e.target.value)} />
            </div>
          </fieldset>
          <fieldset className="fieldset flex-1 py-0">
            <legend className="fieldset-legend">Sort by</legend>
            <select className="select w-full" value={filters.sort} onChange={(e) => update("sort", e.target.value)}>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </fieldset>
          {hasFilters && (
            <button className="btn btn-ghost" onClick={() => { setFilters(initialFilters); setPage(1); }}>
              <FiX /> Clear
            </button>
          )}
        </div>

        <div className="mb-4 flex items-center justify-between text-sm text-base-content/60">
          <span>{data ? `${data.total} service${data.total === 1 ? "" : "s"} found` : " "}</span>
          {isFetching && !isLoading && <span className="loading loading-spinner loading-sm text-primary" />}
        </div>

        {isLoading ? (
          <CardGridSkeleton count={6} />
        ) : !data?.items?.length ? (
          <EmptyState title="No services match your filters" message="Try another keyword or widen your budget range." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((s, i) => (
              <ServiceCard key={s._id} service={s} index={i} />
            ))}
          </div>
        )}
        <Pagination page={page} pages={data?.pages} onChange={(p) => { setPage(p); window.scrollTo({ top: 300, behavior: "smooth" }); }} />
      </section>
    </div>
  );
};

export default Services;
