import { useState } from "react";
import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useDebounce from "../../../hooks/useDebounce";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import Rating from "../../../components/shared/Rating";
import DecoratorFormModal from "./DecoratorFormModal";
import { errorMessage } from "../../../utils/format";

const ManageDecorators = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState({ open: false, decorator: null });
  const debounced = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-decorators", debounced, status, page],
    placeholderData: keepPreviousData,
    queryFn: async () =>
      (await axiosSecure.get("/admin/decorators", { params: { search: debounced, status, page, limit: 8 } })).data,
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-decorators"] });
    queryClient.invalidateQueries({ queryKey: ["decorators"] });
  };

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => (await axiosSecure.patch(`/admin/decorators/${id}/status`, { status })).data,
    onSuccess: (_, v) => {
      toast.success(v.status === "active" ? "Decorator approved" : "Decorator disabled");
      refresh();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const removeMutation = useMutation({
    mutationFn: async (id) => (await axiosSecure.delete(`/admin/decorators/${id}`)).data,
    onSuccess: () => {
      toast.success("Decorator removed (now a regular user)");
      refresh();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const handleRemove = async (d) => {
    const res = await Swal.fire({
      title: `Remove ${d.name} as decorator?`,
      text: "Their account stays, but they lose decorator access.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Remove",
      confirmButtonColor: "#c53030",
    });
    if (res.isConfirmed) removeMutation.mutate(d._id);
  };

  return (
    <div>
      <PageHeader
        title="Manage Decorators"
        subtitle="Add, edit, approve or disable decorator accounts."
        action={
          <button className="btn btn-primary btn-sm" onClick={() => setModal({ open: true, decorator: null })}>
            <FiPlus /> Add decorator
          </button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="input input-sm w-full max-w-xs">
          <FiSearch className="text-base-content/50" />
          <input placeholder="Search name, email, specialty" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        </label>
        <select className="select select-sm w-40" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="disabled">Disabled</option>
        </select>
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState title="No decorators" message="Make a registered user a decorator to get started." />
      ) : (
        <div className="card-soft overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Decorator</th>
                <th>Specialties</th>
                <th>Rating</th>
                <th>Projects</th>
                <th>Active</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((d) => (
                <tr key={d._id} className="hover:bg-base-200/60">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="w-10 rounded-full">
                          <img src={d.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}`} alt="" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">{d.name}</p>
                        <p className="text-xs text-base-content/60">{d.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="max-w-56">
                    <div className="flex flex-wrap gap-1">
                      {(d.specialties || []).map((s) => <span key={s} className="badge badge-secondary badge-soft badge-xs">{s}</span>)}
                    </div>
                  </td>
                  <td><Rating value={d.rating || 0} /></td>
                  <td>{d.completedProjects || 0}</td>
                  <td>
                    <input
                      type="checkbox"
                      className="toggle toggle-success toggle-sm"
                      checked={d.decoratorStatus === "active"}
                      disabled={statusMutation.isPending}
                      onChange={(e) => statusMutation.mutate({ id: d._id, status: e.target.checked ? "active" : "disabled" })}
                      aria-label="Approve or disable"
                    />
                  </td>
                  <td>
                    <div className="flex justify-end gap-1">
                      <button className="btn btn-ghost btn-xs" onClick={() => setModal({ open: true, decorator: d })} aria-label="Edit"><FiEdit2 /></button>
                      <button className="btn btn-ghost btn-xs text-error" onClick={() => handleRemove(d)} aria-label="Remove"><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
      {modal.open && <DecoratorFormModal decorator={modal.decorator} onClose={() => setModal({ open: false, decorator: null })} />}
    </div>
  );
};

export default ManageDecorators;
