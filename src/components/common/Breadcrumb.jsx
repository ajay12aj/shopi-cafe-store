
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumb = ({ items = [] }) => {
  const validItems = items.filter(
    (item) => item && item.label
  );

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/" aria-label="Home">
        <Home size={15} />
      </Link>

      {validItems.map((item, index) => {
        const isLast = index === validItems.length - 1;

        return (
          <span className="breadcrumb-item" key={`${item.label}-${index}`}>
            <ChevronRight size={14} />

            {item.to && !isLast ? (
              <Link to={item.to}>{item.label}</Link>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
