import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const useRole = () => {
  const { user, loading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data, isLoading } = useQuery({
    queryKey: ["role", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => (await axiosSecure.get("/users/role")).data,
  });

  return {
    role: data?.role || "user",
    decoratorStatus: data?.decoratorStatus,
    roleLoading: loading || (!!user && isLoading),
  };
};

export default useRole;
