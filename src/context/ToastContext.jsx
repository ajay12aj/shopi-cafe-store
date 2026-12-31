
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState
} from "react";

import Toast from "../components/common/Toast";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const toastId = useRef(0);

  const showToast = useCallback((
    message,
    type = "success",
    duration = 3000
  ) => {
    if (typeof message !== "string" || !message.trim()) {
      return;
    }

    toastId.current += 1;

    setToast({
      id: toastId.current,
      message: message.trim(),
      type,
      duration
    });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const value = useMemo(() => ({
    showToast,
    hideToast
  }), [showToast, hideToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          visible={true}
          onClose={hideToast}
        />
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
};

export default ToastContext;
