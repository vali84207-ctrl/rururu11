type AdminInputProps = {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | number;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  hint?: string;
};

export function AdminInput({
  label,
  name,
  type = "text",
  defaultValue,
  placeholder,
  required,
  multiline,
  rows = 4,
  hint,
}: AdminInputProps) {
  const inputClass =
    "mt-1.5 w-full rounded border border-[var(--admin-border)] bg-white px-3 py-2 font-sans text-sm text-[var(--admin-text)] outline-none focus:border-[var(--admin-accent)]";

  return (
    <div>
      <label
        htmlFor={name}
        className="font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          defaultValue={defaultValue}
          placeholder={placeholder}
          required={required}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue}
          placeholder={placeholder}
          required={required}
          className={inputClass}
        />
      )}
      {hint && (
        <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">{hint}</p>
      )}
    </div>
  );
}