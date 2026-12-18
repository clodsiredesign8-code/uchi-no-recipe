import { FormField } from "./FormField";

import styles from "./TextInput.module.css";

export function TextInput ({
  label,
  labelSize = "default",
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error
}) {
  // ======================= JSX =================
  // FormFieldコンポ―ネントのchildrenとしてTextInputを配置してコンポ―ネントにしている
  return(
    <FormField
      label={label}
      labelSize={labelSize}
      htmlFor={name}
      required={required}
      error={error}
    >
      <input
        className={styles.input}
        id={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      />
    </FormField>
  );
}
