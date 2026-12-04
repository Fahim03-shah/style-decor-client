import { useQuery } from "@tanstack/react-query";
import axiosPublic from "../../api/axiosPublic";
import { TIME_SLOTS } from "../../utils/constants";

/** Time-slot buttons showing how many decorators are still free for the chosen date. */
const SlotPicker = ({ date, value, onChange }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["availability", date],
    enabled: !!date,
    queryFn: async () => (await axiosPublic.get("/availability", { params: { date } })).data,
  });

  const slots = data?.slots || TIME_SLOTS.map((slot) => ({ slot, available: true, free: null }));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold">Time slot</span>
        {isLoading && <span className="loading loading-spinner loading-xs text-primary" />}
        {data && (
          <span className="text-xs text-base-content/60">{data.activeDecorators} decorators on the team</span>
        )}
      </div>
      {!date ? (
        <p className="rounded-lg bg-base-200 p-3 text-sm text-base-content/60">Pick a date to see availability.</p>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {slots.map(({ slot, available, free }) => (
            <button
              type="button"
              key={slot}
              disabled={!available}
              onClick={() => onChange(slot)}
              className={`btn btn-sm h-auto justify-between py-2 font-normal ${
                value === slot ? "btn-primary" : "btn-outline border-base-300"
              }`}
            >
              <span>{slot}</span>
              <span className="text-xs opacity-70">{available ? (free !== null ? `${free} free` : "") : "Full"}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SlotPicker;
