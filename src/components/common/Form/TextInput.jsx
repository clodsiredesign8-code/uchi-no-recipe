import { FormField } from "./FormField";

import styles from "./TextInput.module.css";

export function TextInput ({
  // 共通のFormFieldに関するprops
  label,
  labelSize = "default",
  type = "text",
  required = false,
  error,
  // inputに渡すprops
  name,
  value,
  onChange,
  placeholder,
  maxLength,
  disabled = false,
}) {
  // ======================= JSX =================
  // FormField のchildrenとしてinput要素を配置している
  return(
    <FormField
      label={label}
      labelSize={labelSize}
      htmlFor={name}
      required={required}
      error={error}
    >
      {/* 子要素としてinputタグがある */}
      <input
        className={`text ${styles.input}`}
        id={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
      />
    </FormField>
  );
}
