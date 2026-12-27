// 材料セクション全体を描くコンポーネント
// 状態は持たず、材料の配列と変更通知をRecipeFormからpropsで受け取る

import { Plus } from "lucide-react";

import { ActionButton } from "../../../../components/common/Button";

import { IngredientRow } from "./IngredientRow";

import styles from "./IngredientsSection.module.css";

export function IngredientsSection({
  // RecipeForm側から貰うもの（作成と編集で変わるものもある）
  ingredients,
  onChangeName,
  onChangeAmount,
  onRemove,
  onAdd,
}) {
  // ===================== JSX =====================
  return (
    <section className={styles.section}>
      {/* 見出し */}
      <h2 className="heading-4">材料</h2>

      {/* 材料名と分量 */}
      {/* RecipeFormから受け取ったingredients配列を1要素ずつ取り出し、 */}
      {/* ingredientとindexを使ってIngredientRowを作り、 */}
      {/* 要素数分のIngredientRowを新しい配列として返している */}
      {ingredients.map((ingredient, index) => (
        <IngredientRow 
          // key：Reactが行同士を見分けるための目印。今は行番号を使っている
          key={index}
          // 以下はIngredientRowの作成に必要なprops
          index={index}
          ingredientName={ingredient.name}
          ingredientAmount={ingredient.amount}
          onChangeName={(value) => onChangeName(index, value)}
          onChangeAmount={(value) => onChangeAmount(index, value)}
          onRemove={() => onRemove(index)}
        />
      ))}

      {/* 追加ボタン */}
      <ActionButton
        type="button"
        variant="secondary"
        width="full"
        icon={<Plus size={18}/>}
        onClick={onAdd}
      >
        材料を追加
      </ActionButton>

    </section>
  )
}