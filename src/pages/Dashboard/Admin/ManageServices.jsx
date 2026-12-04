import { useState } from "react";
import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import axiosPublic from "../../../api/axiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useDebounce from "../../../hooks/useDebounce";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import ServiceFormModal from "./ServiceFormModal";
import { errorMessage, formatBDT } from "../../../utils/format";

const ManageServices = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState({ open: false, service: null });
  const debounced = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-services", debounced, page],
    placeholderData: keepPreviousData,
    queryFn: async () => (await axiosPublic.get("/services", { params: { search: debounced, page, limit: 8 } })).data,
  });

  const remove = useMutation({
    mutationFn: async (id) => (await axiosSecure.delete(`/services/${id}`)).data,
    onSuccess: () => {
      toast.success("Service deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const handleDelete = async (s) => {
    const res = await Swal.fire({
      title: `Delete "${s.service_name}"?`,
      text: "Existing bookings keep their copy of the details.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#c53030",
    });
    if (res.isConfirmed) remove.mutate(s._id);
  };

  return (
    <div>
      <PageHeader
        title="Services & Packages"
        subtitle="Create, update and delete decoration services."
        action={
          <button className="btn btn-primary btn-sm" onClick={() => setModal({ open: true, service: null })}>
            <FiPlus /> New service
          </button>
        }
      />
      <label className="input input-sm mb-4 w-full max-w-sm">
        <FiSearch className="text-base-content/50" />
        <input placeholder="Search by service name" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      </label>

      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState title="No services" message="Create your first decoration service." />
      ) : (
        <div className="card-soft overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Category</th>
                <th>Cost</th>
                <th>Created by</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((s) => (
                <tr key={s._id} className="hover:bg-base-200/60">
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={s.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                      <span className="font-medium">{s.service_name}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-accent badge-soft capitalize">{s.service_category}</span></td>
                  <td className="whitespace-nowrap">{formatBDT(s.cost)} <span className="text-xs text-base-content/60">{s.unit}</span></td>
                  <td className="text-xs">{s.createdByEmail}</td>
                  <td>
                    <div className="flex justify-end gap-1">
                      <button className="btn btn-ghost btn-xs" onClick={() => setModal({ open: true, service: s })} aria-label="Edit"><FiEdit2 /></button>
                      <button className="btn btn-ghost btn-xs text-error" onClick={() => handleDelete(s)} aria-label="Delete"><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
      {modal.open && <ServiceFormModal service={modal.service} onClose={() => setModal({ open: false, service: null })} />}
    </div>
  );
};

export default ManageServices;
