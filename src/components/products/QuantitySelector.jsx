
import { Minus, Plus } from "lucide-react";

const QuantitySelector = ({
  value = 1,
  onChange = () => {},
  min = 1,
  max = 99,
  disabled = false
}) => {
  const currentValue = Number(value);
  const safeValue = Number.isFinite(currentValue)
    ? Math.min(max, Math.max(min, currentValue))
    : min;

  const updateQuantity = (nextValue) => {
    const parsedValue = Number(nextValue);

    if (!Number.isFinite(parsedValue)) return;

    const updatedValue = Math.min(
      max,
      Math.max(min, Math.floor(parsedValue))
    );

    if (updatedValue !== safeValue) {
      onChange(updatedValue);
    }
  };

  return (
    <div
      className="quantity-control"
      aria-label="Product quantity"
    >
      <button
        type="button"
        onClick={() => updateQuantity(safeValue - 1)}
        disabled={disabled || safeValue <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>

      <input
        type="number"
        min={min}
        max={max}
        value={safeValue}
        disabled={disabled}
        aria-label="Quantity"
        onChange={(event) => {
          if (event.target.value !== "") {
            updateQuantity(event.target.value);
          }
        }}
        onBlur={() => {
          if (!Number.isFinite(Number(value))) {
            onChange(min);
          } else {
            updateQuantity(value);
          }
        }}
      />

      <button
        type="button"
        onClick={() => updateQuantity(safeValue + 1)}
        disabled={disabled || safeValue >= max}
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantitySelector;
