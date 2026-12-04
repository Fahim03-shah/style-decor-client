import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { PROJECT_STEPS } from "../../../utils/constants";
import { errorMessage } from "../../../utils/format";

/** Moves a project one step forward in the on-site workflow. */
const useAdvanceStatus = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ id, status }) =>
      (await axiosSecure.patch(`/decorator/projects/${id}/status`, { status })).data,
    onSuccess: (data) => {
      toast.success(`Status updated: ${data.projectStatus}`);
      queryClient.invalidateQueries({ queryKey: ["decorator-projects"] });
      queryClient.invalidateQueries({ queryKey: ["decorator-today"] });
      queryClient.invalidateQueries({ queryKey: ["decorator-earnings"] });
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const advance = async (project) => {
    const next = PROJECT_STEPS[PROJECT_STEPS.indexOf(project.projectStatus) + 1];
    if (!next) return;
    const res = await Swal.fire({
      title: `Move to "${next}"?`,
      text: next === "Completed" ? "The client will see the project as completed." : "The client will see this update.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Update",
      confirmButtonColor: "#9a3b24",
    });
    if (res.isConfirmed) mutation.mutate({ id: project._id, status: next });
  };

  return { advance, isPending: mutation.isPending };
};

export const nextStep = (current) => PROJECT_STEPS[PROJECT_STEPS.indexOf(current) + 1];

export default useAdvanceStatus;
