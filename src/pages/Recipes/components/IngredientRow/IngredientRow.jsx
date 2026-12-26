// 材料1行分を描くコンポーネント
// 状態は持たず、値と変更通知をRecipeFormからpropsで受け取る

import { GripVertical, X } from "lucide-react";

import { TextInput } from "../../../../components/common/Form/TextInput";
import { ActionButton } from "../../../../components/common/Button";

import styles from "./IngredientRow.module.css";

export function IngredientRow({
  index,
  ingredientName,
  ingredientAmount,
  onChangeName,
  onChangeAmount,
  onRemove,
}) {
  // =================== JSX ======================
  // 材料1行分
  return (
    <div className={styles.row}>
      {/* 移動用アイコン（並び替えは任意実装） */}
      <span className={styles.dragIcon}>
        <GripVertical size={20} />
      </span>

      {/* 材料名 */}
      <div className={styles.nameField}>
        <TextInput
          name={`ingredient-name-${index}`}
          placeholder="例：卵"
          value={ingredientName}
          onChange={(event) => onChangeName(event.target.value)}
        />
      </div>
      
      {/* 分量 */}
      <div className={styles.amountField}>
        <TextInput 
          name={`ingredient-amount-${index}`}
          placeholder="2個"
          value={ingredientAmount}
          onChange={(event) => onChangeAmount(event.target.value)}
        />
      </div>

      {/* ×ボタン */}
      <ActionButton type="button" variant="icon" onClick={onRemove}>
        <X size={20} />
      </ActionButton>
    </div>
  )
}