import { Link } from "react-router-dom";

// inverted: for use on the dark green brand panel.
const Logo = ({ onClick, className = "", inverted = false }) => (
  <Link
    to="/"
    onClick={onClick}
    className={`inline-flex items-center gap-2.5 ${className}`}
  >
    <span
      aria-hidden="true"
      className={`grid size-8 place-items-center rounded-md font-heading text-lg font-bold ${
        inverted
          ? "bg-primary-foreground text-primary"
          : "bg-primary text-primary-foreground"
      }`}
    >
      C
    </span>
    <span
      className={`font-heading text-xl font-semibold tracking-tight ${
        inverted ? "text-primary-foreground" : ""
      }`}
    >
      Career
      <span className={inverted ? "text-highlight" : "text-primary"}>
        Connect
      </span>
    </span>
  </Link>
);

export default Logo;