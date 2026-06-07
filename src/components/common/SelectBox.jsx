// Labeled select. `options` is an array of { value, label }.
export default function SelectBox({ label, options = [], className = '', id, ...rest }) {
  return (
    <label className="form-field" htmlFor={id}>
      {label && <span className="form-label">{label}</span>}
      <select id={id} className={`form-input ${className}`.trim()} {...rest}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
