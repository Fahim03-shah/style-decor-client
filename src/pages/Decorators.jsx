import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { FiSearch } from "react-icons/fi";
import axiosPublic from "../api/axiosPublic";
import useDebounce from "../hooks/useDebounce";
import DecoratorCard from "../components/cards/DecoratorCard";
import Pagination from "../components/shared/Pagination";
import EmptyState from "../components/shared/EmptyState";
import { CardGridSkeleton } from "../components/shared/Skeletons";
import { SPECIALTIES } from "../utils/constants";

const Decorators = () => {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["decorators", debounced, specialty, page],
    placeholderData: keepPreviousData,
    queryFn: async () =>
      (await axiosPublic.get("/decorators", { params: { search: debounced, specialty, page, limit: 8 } })).data,
  });

  return (
    <div className="container-x py-12">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-2">Our decorators</p>
          <h1 className="text-4xl font-semibold">Find a specialist</h1>
          <p className="mt-2 text-base-content/70">Every decorator is approved by our admin team.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="input">
            <FiSearch className="text-base-content/50" />
            <input
              type="search"
              placeholder="Search by name or specialty"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </label>
          <select className="select" value={specialty} onChange={(e) => { setSpecialty(e.target.value); setPage(1); }}>
            <option value="">All specialties</option>
            {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      {isLoading ? (
        <CardGridSkeleton count={8} cols="sm:grid-cols-2 lg:grid-cols-4" />
      ) : !data?.items?.length ? (
        <EmptyState title="No decorators found" message="Try a different name or specialty." />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((d, i) => <DecoratorCard key={d._id} decorator={d} index={i} />)}
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
    </div>
  );
};

export default Decorators;
