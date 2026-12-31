
import { useEffect } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  X
} from "lucide-react";

const toastIcons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info
};

const Toast = ({
  message = "",
  type = "success",
  visible = false,
  duration = 3000,
  onClose = () => {}
}) => {
  useEffect(() => {
    if (!visible || duration <= 0) return;

    const timer = window.setTimeout(() => {
      onClose();
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visible, duration, onClose]);

  if (!visible || !message) return null;

  const Icon = toastIcons[type] || Info;

  const normalizedType = toastIcons[type]
    ? type
    : "info";

  return (
    <div
      className={`toast toast--${normalizedType}`}
      role={normalizedType === "error" ? "alert" : "status"}
      aria-live={normalizedType === "error" ? "assertive" : "polite"}
    >
      <span className="toast-icon">
        <Icon size={21} />
      </span>

      <p className="toast-message">{message}</p>

      <button
        type="button"
        className="toast-close"
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default Toast;
