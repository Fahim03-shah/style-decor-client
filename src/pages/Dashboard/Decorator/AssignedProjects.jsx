import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { FiCalendar, FiClock, FiMapPin, FiPhone, FiUser, FiArrowRight } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PageHeader from "../../../components/dashboard/PageHeader";
import { TableSkeleton } from "../../../components/shared/Skeletons";
import EmptyState from "../../../components/shared/EmptyState";
import Pagination from "../../../components/shared/Pagination";
import StatusBadge from "../../../components/shared/StatusBadge";
import ProjectProgress from "../../../components/dashboard/ProjectProgress";
import useAdvanceStatus, { nextStep } from "./useAdvanceStatus";
import { formatBDT, formatDate } from "../../../utils/format";

export const ProjectCard = ({ project, onAdvance, busy }) => {
  const next = nextStep(project.projectStatus);
  return (
    <article className="card-soft p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold">{project.serviceName}</h3>
            <StatusBadge status={project.status} />
            <span className="badge badge-ghost badge-sm capitalize">{project.serviceMode}</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-base-content/70">
            <span className="flex items-center gap-1"><FiCalendar /> {formatDate(project.bookingDate)}</span>
            <span className="flex items-center gap-1"><FiClock /> {project.timeSlot}</span>
            <span className="flex items-center gap-1"><FiMapPin /> {project.location}</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-base-content/70">
            <span className="flex items-center gap-1"><FiUser /> {project.userName} ({project.userEmail})</span>
            {project.phone && <span className="flex items-center gap-1"><FiPhone /> {project.phone}</span>}
          </div>
          {project.notes && <p className="rounded-lg bg-base-200 px-3 py-2 text-sm">“{project.notes}”</p>}
          <p className="text-sm">Project value: <span className="font-semibold">{formatBDT(project.totalCost)}</span></p>
        </div>
        {next ? (
          <button className="btn btn-primary btn-sm shrink-0" disabled={busy} onClick={() => onAdvance(project)}>
            Mark “{next}” <FiArrowRight />
          </button>
        ) : (
          <span className="badge badge-success">Completed</span>
        )}
      </div>
      <div className="mt-4 overflow-x-auto border-t border-base-300 pt-4">
        <ProjectProgress current={project.projectStatus} />
      </div>
    </article>
  );
};

const AssignedProjects = () => {
  const axiosSecure = useAxiosSecure();
  const { advance, isPending } = useAdvanceStatus();
  const [status, setStatus] = useState("active");
  const [sort, setSort] = useState("date_asc");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["decorator-projects", status, sort, page],
    placeholderData: keepPreviousData,
    queryFn: async () => (await axiosSecure.get("/decorator/projects", { params: { status, sort, page, limit: 6 } })).data,
  });

  return (
    <div>
      <PageHeader
        title="My Assigned Projects"
        subtitle="Update each project step by step so clients can follow along."
        action={
          <div className="flex gap-2">
            <div role="tablist" className="tabs tabs-box tabs-sm">
              {[["active", "Active"], ["completed", "Completed"], ["", "All"]].map(([v, l]) => (
                <button key={l} role="tab" className={`tab ${status === v ? "tab-active" : ""}`} onClick={() => { setStatus(v); setPage(1); }}>{l}</button>
              ))}
            </div>
            <select className="select select-sm w-36" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="date_asc">Date ↑</option>
              <option value="date_desc">Date ↓</option>
              <option value="status">Status</option>
            </select>
          </div>
        }
      />
      {isLoading ? (
        <TableSkeleton />
      ) : !data?.items?.length ? (
        <EmptyState title="No projects here" message="Projects assigned to you by the admin will appear here." />
      ) : (
        <div className="grid gap-4">
          {data.items.map((p) => <ProjectCard key={p._id} project={p} onAdvance={advance} busy={isPending} />)}
        </div>
      )}
      <Pagination page={page} pages={data?.pages} onChange={setPage} />
    </div>
  );
};

export default AssignedProjects;
