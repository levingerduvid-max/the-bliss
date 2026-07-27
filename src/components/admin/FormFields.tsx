import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const fieldClasses =
  "focus-ring w-full rounded-lg border border-line bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/40";

export function TextField({
  label,
  name,
  ...rest
}: { label: string; name: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white/70">
        {label}
      </label>
      <input id={name} name={name} className={fieldClasses} {...rest} />
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  rows = 4,
  ...rest
}: { label: string; name: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white/70">
        {label}
      </label>
      <textarea id={name} name={name} rows={rows} className={fieldClasses} {...rest} />
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  ...rest
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
} & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white/70">
        {label}
      </label>
      <select id={name} name={name} className={fieldClasses} {...rest}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-surface">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function CheckboxField({
  label,
  name,
  ...rest
}: { label: string; name: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label htmlFor={name} className="flex items-center gap-2.5 text-sm text-white/70">
      <input
        id={name}
        name={name}
        type="checkbox"
        className="h-4 w-4 rounded border-line bg-white/[0.03] accent-blue"
        {...rest}
      />
      {label}
    </label>
  );
}
