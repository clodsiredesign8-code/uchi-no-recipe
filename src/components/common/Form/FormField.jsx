import styles from "./FormField.module.css";

export function FormField({
  label,
  labelSize = "default",
  htmlFor,
  required = false,
  error,
  children,
}) {
  // ======================= JSX =====================
  return (
    <div className={styles.field}>
      {/* 共通のラベル部分 */}
      {label && (
        // ラベル
        <label
          className={`${styles.label} ${styles[`label--${labelSize}`]}`}
          htmlFor={htmlFor}
        >
          {label}
          {/* 必須チェック */}
          {required && <span className={styles.required}>必須</span>}
        </label>
      )}

      {/* 入力部分 */}
      {children}

      {/* エラーメッセージ */}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
