import { FormField } from "./FormField";

import styles from "./Textarea.module.css";

export function Textarea({
  label,
  labelSize = "default",
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
  maxLength,
  required = false,
  disabled = false,
  error,
}) {
  // ====================== JSX ====================
  // FormFieldのchildren要素としてtextarea要素を配置している
  return (
    <FormField
      label={label}
      labelSize={labelSize}
      htmlFor={name}
      required={required}
      error={error}
    >
      <textarea
        className={styles.textarea}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
      />
    </FormField>
  );
}
