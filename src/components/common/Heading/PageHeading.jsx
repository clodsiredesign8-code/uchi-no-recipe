import styles from "./PageHeading.module.css";

export function PageHeading({ title, action }) {
  return (
    <div className={styles.heading}>
      {title}

      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}