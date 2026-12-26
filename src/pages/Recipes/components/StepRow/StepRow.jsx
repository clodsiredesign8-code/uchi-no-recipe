// 作り方1行分を描くコンポーネント
// 状態は持たず、値と変更通知をRecipeFormからpropsで受け取る

import { GripVertical, X } from "lucide-react";

import { Textarea } from "../../../../components/common/Form/Textarea";
import { ActionButton } from "../../../../components/common/Button";

import styles from "./StepRow.module.css";

export function StepRow({
  index,
  text,
  onChangeText,
  onRemove,
}) {
  // =================== JSX ======================
  // 作り方1行分
  return (
    <div className={styles.row}>
      {/* 移動用アイコン（並び替えは任意実装） */}
      <span className={styles.dragIcon}>
        <GripVertical size={20} />
      </span>

      {/* 番号 */}
      <span className={styles.number}>{index + 1}.</span>

      {/* 工程の文章 */}
      <div className={styles.textField}>
        <Textarea
          name={`step-text-${index}`}
          placeholder="例：卵を溶く"
          value={text}
          onChange={(event) => onChangeText(event.target.value)}
        />
      </div>

      {/* ×ボタン */}
      <ActionButton type="button" variant="icon" onClick={onRemove}>
        <X size={20} />
      </ActionButton>
    </div>
  );
}