import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { FiSearch, FiBriefcase } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useDebounce from "../../../hooks/useDebounce";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import DecoratorFormModal from "./DecoratorFormModal";
import { formatDate } from "../../../utils/format";

const roleBadge = { admin: "badge-primary", decorator: "badge-secondary", user: "badge-ghost" };

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const [makeDecorator, setMakeDecorator] = useState(null);
  const debounced = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-users", debounced, role, page],
    placeholderData: keepPreviousData,
    queryFn: async () => (await axiosSecure.get("/users", { params: { search: debounced, role, page, limit: 10 } })).data,
  });

  return (
    <div>
      <PageHeader title="Users" subtitle="All registered accounts. Make a user a decorator from here." />
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="input input-sm w-full max-w-xs">
          <FiSearch className="text-base-content/50" />
          <input placeholder="Search name or email" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        </label>
        <select className="select select-sm w-40" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
          <option value="">All roles</option>
          <option value="user">Users</option>
          <option value="decorator">Decorators</option>
          <option value="admin">Admins</option>
        </select>
      </div>
      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState title="No users found" />
      ) : (
        <div className="card-soft overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Joined</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => (
                <tr key={u._id} className="hover:bg-base-200/60">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="w-9 rounded-full">
                          <img src={u.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name || "U")}`} alt="" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">{u.name}</p>
                        <p className="text-xs text-base-content/60">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className={`badge badge-sm capitalize ${roleBadge[u.role] || ""}`}>{u.role}</span></td>
                  <td className="text-sm">{formatDate(u.createdAt)}</td>
                  <td className="text-right">
                    {u.role === "user" ? (
                      <button className="btn btn-outline btn-secondary btn-xs" onClick={() => setMakeDecorator(u)}>
                        <FiBriefcase /> Make decorator
                      </button>
                    ) : (
                      <span className="text-xs text-base-content/50">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
      {makeDecorator && <DecoratorFormModal presetEmail={makeDecorator.email} onClose={() => setMakeDecorator(null)} />}
    </div>
  );
};

export default ManageUsers;
