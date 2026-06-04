export default function FormField({
  id,
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  required = false,
  autoComplete,
  hint,
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
      />
      {hint ? <span className="form-field__hint">{hint}</span> : null}
    </div>
  );
}
