import styles  from "./Button.module.css";

export function Button({
  variant = "primary",
  icon = null,
  children,
  onClick,
  type = "button",
}) {
  return(
    <button
      className={`${styles.button} ${styles[variant]} ${icon ? styles.withIcon : ""}`}
      type={type}
      onClick={onClick}
    >
      {icon}
      {children}
    </button>
  );
}