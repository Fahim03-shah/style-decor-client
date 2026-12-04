import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PageHeader from "../../../components/dashboard/PageHeader";
import LoadingSpinner from "../../../components/shared/LoadingSpinner";
import EmptyState from "../../../components/shared/EmptyState";
import useAdvanceStatus from "./useAdvanceStatus";
import { ProjectCard } from "./AssignedProjects";
import { TIME_SLOTS } from "../../../utils/constants";
import { formatDate, localISODate } from "../../../utils/format";

const TodaySchedule = () => {
  const axiosSecure = useAxiosSecure();
  const { advance, isPending } = useAdvanceStatus();
  const [date, setDate] = useState(localISODate());

  const { data, isLoading } = useQuery({
    queryKey: ["decorator-today", date],
    queryFn: async () => (await axiosSecure.get("/decorator/today", { params: { date } })).data,
  });

  const items = data?.items || [];

  return (
    <div>
      <PageHeader
        title="Today's Schedule"
        subtitle={formatDate(date)}
        action={<input type="date" className="input input-sm" value={date} onChange={(e) => setDate(e.target.value)} />}
      />
      {isLoading ? (
        <LoadingSpinner />
      ) : !items.length ? (
        <EmptyState title="Free day" message="No projects are scheduled for this date." />
      ) : (
        <ul className="timeline timeline-vertical timeline-compact">
          {TIME_SLOTS.filter((s) => items.some((i) => i.timeSlot === s)).map((slot, idx, arr) => (
            <li key={slot}>
              {idx > 0 && <hr className="bg-primary" />}
              <div className="timeline-middle">
                <span className="block h-3 w-3 rounded-full bg-primary" />
              </div>
              <div className="timeline-end mb-6 w-full">
                <p className="mb-2 text-sm font-semibold text-primary">{slot}</p>
                <div className="grid gap-3">
                  {items.filter((i) => i.timeSlot === slot).map((p) => (
                    <ProjectCard key={p._id} project={p} onAdvance={advance} busy={isPending} />
                  ))}
                </div>
              </div>
              {idx < arr.length - 1 && <hr className="bg-primary" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodaySchedule;
