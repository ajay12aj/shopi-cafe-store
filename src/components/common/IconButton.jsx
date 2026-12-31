
const IconButton = ({
  icon,
  label,
  onClick,
  active = false,
  pressed,
  disabled = false,
  type = "button",
  className = "",
  title,
  ...buttonProps
}) => {
  const buttonClasses = [
    "icon-button",
    active ? "is-active" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...buttonProps}
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={
        typeof pressed === "boolean" ? pressed : undefined
      }
      title={title || label}
    >
      {icon}
    </button>
  );
};

export default IconButton;
