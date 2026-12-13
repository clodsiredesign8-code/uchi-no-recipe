import { Link } from "react-router";
import styles from "./Button.module.css";

export function LinkButton({
  to,
  variant = "text",
  width="full",
  icon = null,
  className = "",
  children
}){
  return(
    <Link
      to={to}
      className={`
        ${styles.button} 
        ${styles[variant]} 
        ${styles[width]}
        ${icon ? styles.withIcon : ""}
        ${className}
      `}
    >
      {icon}
      {children}
    </Link>
  );
}