import { Link, NavLink, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { FiMenu, FiGrid, FiUser, FiLogOut } from "react-icons/fi";
import Logo from "./Logo";
import useAuth from "../../hooks/useAuth";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/decorators", label: "Decorators" },
  { to: "/coverage", label: "Coverage" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
    isActive ? "bg-primary/10 text-primary" : "text-base-content/80 hover:text-primary"
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out. See you soon!");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-base-300/70 bg-base-100/85 backdrop-blur">
      <nav className="container-x navbar min-h-16 px-0">
        <div className="navbar-start gap-1">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Open menu">
              <FiMenu className="text-xl" />
            </button>
            <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === "/"}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
              {user && (
                <li>
                  <NavLink to="/dashboard">Dashboard</NavLink>
                </li>
              )}
            </ul>
          </div>
          <Logo />
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-2">
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-sm btn-outline btn-primary hidden sm:inline-flex">
                <FiGrid /> Dashboard
              </Link>
              <div className="dropdown dropdown-end">
                <button tabIndex={0} className="avatar btn btn-ghost btn-circle" aria-label="Profile menu">
                  <div className="w-10 rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-base-100">
                    <img
                      src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "U")}&background=9A3B24&color=fff`}
                      alt={user.displayName || "User"}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </button>
                <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-60 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
                  <li className="menu-title px-3 py-2">
                    <span className="block truncate text-base-content">{user.displayName}</span>
                    <span className="block truncate text-xs font-normal">{user.email}</span>
                  </li>
                  <li>
                    <Link to="/dashboard/profile">
                      <FiUser /> My Profile
                    </Link>
                  </li>
                  <li>
                    <Link to="/dashboard">
                      <FiGrid /> Dashboard
                    </Link>
                  </li>
                  <li>
                    <button onClick={handleLogout} className="text-error">
                      <FiLogOut /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-sm btn-ghost">
                Login
              </Link>
              <Link to="/register" className="btn btn-sm btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
