
import { LoaderCircle } from "lucide-react";

const Loader = ({
  label = "Loading...",
  size = "medium",
  fullScreen = false
}) => {
  const loaderClasses = [
    "loader-wrapper",
    `loader--${size}`,
    fullScreen ? "loader--fullscreen" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={loaderClasses}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <LoaderCircle
        className="loader-spinner"
        aria-hidden="true"
      />

      {label && (
        <span className="loader-label">{label}</span>
      )}
    </div>
  );
};

export default Loader;
