
const SectionHeading = ({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className = ""
}) => {
  return (
    <div
      className={`section-heading section-heading--${align} ${className}`}
    >
      <div className="section-heading-content">
        {eyebrow && (
          <span className="eyebrow">{eyebrow}</span>
        )}

        <h2>{title}</h2>

        {description && <p>{description}</p>}
      </div>

      {action && (
        <div className="section-heading-action">
          {action}
        </div>
      )}
    </div>
  );
};

export default SectionHeading;
