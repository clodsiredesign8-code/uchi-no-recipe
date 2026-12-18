import { ButtonBase } from "./ButtonBase";

// ActionButtonとして呼び出された場合は、
// ButtonBaseにas="button"と、ボタン固有のpropsを渡す
export function ActionButton({
  type = "button",
  onClick,
  width = "content",
  ...props
}) {
  return (
    <ButtonBase
      as="button"
      type={type}
      onClick={onClick}
      width={width}
      {...props}
    />
  );
}
