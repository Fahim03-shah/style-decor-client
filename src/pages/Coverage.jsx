import { useMemo, useState } from "react";
import { FiSearch, FiMapPin } from "react-icons/fi";
import CoverageMap from "../components/map/CoverageMap";
import coverage from "../data/coverage";

const Coverage = () => {
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return coverage;
    return coverage.filter(
      (c) => c.district.toLowerCase().includes(q) || c.areas.some((a) => a.toLowerCase().includes(q))
    );
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (results[0]) setFocus(results[0]);
  };

  return (
    <div className="container-x py-12">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow mb-2">Service coverage</p>
        <h1 className="text-4xl font-semibold md:text-5xl">Where we decorate</h1>
        <p className="mt-3 text-base-content/70">
          Search your district or area to see if our on-site teams reach you. In-studio consultations are available at
          every hub.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <aside className="card-soft flex flex-col p-4 lg:max-h-[560px]">
          <form onSubmit={handleSearch} className="join mb-4 w-full">
            <label className="input join-item w-full">
              <FiSearch className="text-base-content/50" />
              <input
                type="search"
                className="grow"
                placeholder="District or area, e.g. Gulshan"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button className="btn btn-primary join-item">Go</button>
          </form>
          <p className="mb-2 text-xs text-base-content/60">{results.length} location(s)</p>
          <ul className="flex-1 space-y-2 overflow-y-auto pr-1">
            {results.map((c) => (
              <li key={c.district}>
                <button
                  onClick={() => setFocus(c)}
                  className={`w-full rounded-xl border p-3 text-left transition hover:border-primary ${
                    focus?.district === c.district ? "border-primary bg-primary/5" : "border-base-300"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-semibold"><FiMapPin className="text-primary" /> {c.district}</span>
                    {c.hub && <span className="badge badge-accent badge-sm">Studio hub</span>}
                  </span>
                  <span className="mt-1 block text-xs text-base-content/60">{c.areas.join(" · ")}</span>
                </button>
              </li>
            ))}
            {!results.length && (
              <li className="rounded-xl bg-base-200 p-4 text-sm">
                We don't cover this area yet. You can still book an in-studio consultation.
              </li>
            )}
          </ul>
        </aside>
        <div className="lg:col-span-2">
          <CoverageMap locations={results.length ? results : coverage} focus={focus} height="h-[460px] lg:h-[560px]" />
        </div>
      </div>
    </div>
  );
};

export default Coverage;
