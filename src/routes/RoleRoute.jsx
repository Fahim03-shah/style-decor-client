import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import LoadingSpinner from "../components/shared/LoadingSpinner";

/** Allows the route only for the given role (used inside PrivateRoute). */
const RoleRoute = ({ allow, children }) => {
  const { user, loading } = useAuth();
  const { role, decoratorStatus, roleLoading } = useRole();

  if (loading || roleLoading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (role !== allow) return <Navigate to="/dashboard" replace />;
  if (allow === "decorator" && decoratorStatus === "disabled") {
    return (
      <div className="card-soft p-10 text-center">
        <h2 className="text-2xl font-semibold">Your decorator account is disabled</h2>
        <p className="mt-2 text-base-content/70">Please contact the StyleDecor admin team to re-activate it.</p>
      </div>
    );
  }
  return children;
};

export const AdminRoute = ({ children }) => <RoleRoute allow="admin">{children}</RoleRoute>;
export const DecoratorRoute = ({ children }) => <RoleRoute allow="decorator">{children}</RoleRoute>;
export const UserRoute = ({ children }) => <RoleRoute allow="user">{children}</RoleRoute>;

export default RoleRoute;
