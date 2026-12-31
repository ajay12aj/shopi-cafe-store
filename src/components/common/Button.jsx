
import { LoaderCircle } from "lucide-react";

const Button = ({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  isLoading = false,
  loadingText = "Please wait...",
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  block = false,
  className = "",
  ...buttonProps
}) => {
  const buttonClasses = [
    "button",
    `button--${variant}`,
    `button--${size}`,
    block ? "button--block" : "",
    isLoading ? "is-loading" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...buttonProps}
      type={type}
      className={buttonClasses}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
    >
      {isLoading ? (
        <>
          <LoaderCircle
            size={18}
            className="button-spinner"
            aria-hidden="true"
          />

          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {leftIcon && (
            <span className="button-icon">
              {leftIcon}
            </span>
          )}

          <span>{children}</span>

          {rightIcon && (
            <span className="button-icon">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
};

export default Button;
