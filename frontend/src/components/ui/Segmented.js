export function Segmented({ options, value, onChange }) {
  return (
    <div className="segmented" role="tablist">
      {options.map((option) => (
        <button
          key={option}
          role="tab"
          aria-selected={value === option}
          onClick={() => onChange(option)}
          className={`segmented-item ${value === option ? "segmented-item-active" : ""}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Segmented;
