import { Link } from "react-router";

import { ButtonBase } from "./ButtonBase";

// LinkButtonとして呼び出された場合は、
// 1)to,を取り出してLink要素のtoとして入れる
// 2)variant,width,iconには初期値を入れる
// 3)asとしてLinkを指定して、遷移先と残りのpropsをButtonBaseに渡す
export function LinkButton({
  to,
  variant = "text",
  width="content",
  icon = null,
  ...props
}){
  return(
    <ButtonBase
      as={Link}
      to={to}
      variant={variant}
      width={width}
      {...props}
    />
  );
}
