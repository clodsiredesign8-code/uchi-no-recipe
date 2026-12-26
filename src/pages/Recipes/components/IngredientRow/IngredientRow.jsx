// 材料1行分を描くコンポーネント
// 状態は持たず、値と変更通知をRecipeFormからpropsで受け取る

import { X } from "lucide-react";

import { TextInput } from "../../../../components/common/Form/TextInput";
import { ActionButton } from "../../../../components/common/Button";

import styles from "./IngredientRow.module.css";

export function IngredientRow({
  index,
  showLabel,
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
      {/* 材料名 */}
      {/* ラベルは1行目のみshowLabel、2行目からはなし */}
      <div className={styles.nameField}>
        <TextInput
          label={ showLabel ? "材料名" : undefined}
          name={`ingredient-name-${index}`}
          placeholder="例：卵"
          value={ingredientName}
          onChange={(event) => onChangeName(event.target.value)}
        />
      </div>
      
      {/* 分量 */}
      <div className={styles.amountField}>
        <TextInput 
          label={showLabel ? "分量" : undefined}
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