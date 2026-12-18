import styles  from "./Button.module.css";

export function ButtonBase({
  as: Element = "button",
  variant = "primary",
  width,
  icon = null,
  className = "",
  children,
  // 表示設定として取り出さなかったpropsを、残り（rest)としてまとめる
  ...props
}) {
  // それぞれ指定があったらそのスタイルを使う
  const widthClass = width ? styles[width] : "";
  const iconClass = icon ? styles.withIcon : "";

  // =========================== JSX ============================
  return(
      // 上記の残りの要素（つまりLink固有のpropsなど）が{...props}にまとまって子要素に送られる
      // className：見た目はすべてButton.module.cssで管理している。
    <Element
      {...props}
      className={`
          ${styles.button}
          ${styles[variant]} 
          ${widthClass} 
          ${iconClass} 
          ${className}
        `}
    >
      {icon}
      {children}
    </Element>
  );
}
