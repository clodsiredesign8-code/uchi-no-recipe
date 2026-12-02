import styles from './Input.module.css';

export function Input ({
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
  return(
    <div className={styles.inputWrapper}>
      {label && (
        // ラベル
        <label className={`${styles.label} ${styles[`label--${labelSize}`]}`} htmlFor={name}>
          {label}
          {/* 必須チェック */}
          {required && <span className={styles.required}>必須</span>}
        </label>
      )}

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

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}