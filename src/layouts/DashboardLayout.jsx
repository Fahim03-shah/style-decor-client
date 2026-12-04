import { NavLink, Outlet, useNavigate } from "react-router";
import toast from "react-hot-toast";
import {
  FiHome,
  FiUser,
  FiCalendar,
  FiCreditCard,
  FiGrid,
  FiUsers,
  FiBriefcase,
  FiBarChart2,
  FiLayers,
  FiClock,
  FiDollarSign,
  FiLogOut,
  FiMenu,
  FiClipboard,
} from "react-icons/fi";
import Logo from "../components/shared/Logo";
import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import ScrollToTop from "../components/shared/ScrollToTop";

const MENUS = {
  user: [
    { to: "/dashboard/my-bookings", label: "My Bookings", icon: FiCalendar },
    { to: "/dashboard/payment-history", label: "Payment History", icon: FiCreditCard },
  ],
  admin: [
    { to: "/dashboard/analytics", label: "Revenue & Analytics", icon: FiBarChart2 },
    { to: "/dashboard/manage-bookings", label: "Manage Bookings", icon: FiClipboard },
    { to: "/dashboard/manage-services", label: "Services & Packages", icon: FiLayers },
    { to: "/dashboard/manage-decorators", label: "Manage Decorators", icon: FiBriefcase },
    { to: "/dashboard/manage-users", label: "Users", icon: FiUsers },
  ],
  decorator: [
    { to: "/dashboard/assigned-projects", label: "My Assigned Projects", icon: FiBriefcase },
    { to: "/dashboard/today", label: "Today's Schedule", icon: FiClock },
    { to: "/dashboard/earnings", label: "Earnings & Payments", icon: FiDollarSign },
  ],
};

const itemClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
    isActive ? "bg-primary text-primary-content shadow-sm" : "text-base-content/75 hover:bg-base-300/60"
  }`;

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const { role, roleLoading } = useRole();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/");
  };

  const closeDrawer = () => {
    const el = document.getElementById("dashboard-drawer");
    if (el) el.checked = false;
  };

  return (
    <div className="drawer lg:drawer-open">
      <ScrollToTop />
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex min-h-screen flex-col bg-base-200/60">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-base-300 bg-base-100/90 px-4 backdrop-blur lg:px-8">
          <div className="flex items-center gap-2">
            <label htmlFor="dashboard-drawer" className="btn btn-ghost btn-circle lg:hidden" aria-label="Open sidebar">
              <FiMenu className="text-xl" />
            </label>
            <div className="lg:hidden">
              <Logo />
            </div>
            <p className="hidden text-sm text-base-content/60 lg:block">
              Welcome back, <span className="font-semibold text-base-content">{user?.displayName}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge badge-accent badge-soft capitalize">{roleLoading ? "…" : role}</span>
            <div className="avatar">
              <div className="w-9 rounded-full">
                <img
                  src={user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || "U")}`}
                  alt=""
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="dashboard-drawer" className="drawer-overlay" aria-label="Close sidebar" />
        <aside className="flex min-h-full w-72 flex-col border-r border-base-300 bg-base-100 p-5">
          <div className="mb-8 px-2">
            <Logo />
          </div>
          {roleLoading ? (
            <LoadingSpinner />
          ) : (
            <nav className="flex flex-1 flex-col gap-1" onClick={closeDrawer}>
              <NavLink to="/dashboard" end className={itemClass}>
                <FiGrid /> Overview
              </NavLink>
              <NavLink to="/dashboard/profile" className={itemClass}>
                <FiUser /> My Profile
              </NavLink>
              <p className="mt-5 mb-1 px-4 text-xs font-semibold uppercase tracking-wider text-base-content/50">
                {role === "admin" ? "Administration" : role === "decorator" ? "Workspace" : "My Activity"}
              </p>
              {MENUS[role]?.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} className={itemClass}>
                  <Icon /> {label}
                </NavLink>
              ))}
              <div className="mt-auto space-y-1 border-t border-base-300 pt-4">
                <NavLink to="/" className={itemClass}>
                  <FiHome /> Back to Home
                </NavLink>
                <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-error hover:bg-error/10">
                  <FiLogOut /> Logout
                </button>
              </div>
            </nav>
          )}
        </aside>
      </div>
    </div>
  );
};

export default DashboardLayout;
