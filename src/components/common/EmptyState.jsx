
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const EmptyState = ({
  icon = null,
  title = "Nothing here yet.",
  description = "There is currently nothing to display.",
  actionLabel,
  actionLink,
  onAction,
  className = ""
}) => {
  const classes = ["empty-state", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      {icon && (
        <div className="empty-state-icon">
          {icon}
        </div>
      )}

      <h3>{title}</h3>

      <p>{description}</p>

      {actionLabel && (
        actionLink ? (
          <Link to={actionLink} className="button button--primary">
            {actionLabel}
            <ArrowRight size={17} />
          </Link>
        ) : (
          <button
            type="button"
            className="button button--primary"
            onClick={onAction}
            disabled={!onAction}
          >
            {actionLabel}
            <ArrowRight size={17} />
          </button>
        )
      )}
    </section>
  );
};

export default EmptyState;
