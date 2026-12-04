import { Link } from "react-router";

const Logo = ({ light = false }) => (
  <Link to="/" className="flex items-center gap-2" aria-label="StyleDecor home">
    <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#9A3B24" />
      <path d="M32 12c4 8 12 10 12 20a12 12 0 0 1-24 0c0-10 8-12 12-20z" fill="#E8B04B" />
      <circle cx="32" cy="34" r="5" fill="#FFF8EE" />
    </svg>
    <span className={`font-display text-2xl font-semibold ${light ? "text-base-100" : "text-base-content"}`}>
      Style<span className="text-primary">Decor</span>
    </span>
  </Link>
);

export default Logo;
