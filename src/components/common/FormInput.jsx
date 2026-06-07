// Labeled input field. Pass `as="textarea"` for a multiline field.
export default function FormInput({ label, as = 'input', className = '', id, ...rest }) {
  const Field = as;
  return (
    <label className="form-field" htmlFor={id}>
      {label && <span className="form-label">{label}</span>}
      <Field id={id} className={`form-input ${className}`.trim()} {...rest} />
    </label>
  );
}
