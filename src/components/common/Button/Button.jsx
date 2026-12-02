import { styles } from "./Button.module.css";

export function Button({
  variant = "primary",
  children,
  onClick,
  type = " button",
}) {
  return(
    <button
      className={`${styles.button} ${styles[variant]}`}
      type={type}
      onClick={onClick}
    >
      {children}
    </button>
  );
}