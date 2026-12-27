// 作り方セクション全体を描くコンポーネント
// 状態は持たず、作り方の配列と変更通知をRecipeFormからpropsで受け取る

import { Plus } from "lucide-react";

import { ActionButton } from "../../../../components/common/Button";

import { StepRow } from "./StepRow";

import styles from "./StepsSection.module.css";

export function StepsSection({
  // RecipeForm側から貰うもの（作成と編集で変わるものもある）
  steps,
  onChangeText,
  onRemove,
  onAdd,
}) {
  // ===================== JSX =====================
  return (
    <section className={styles.section}>
      {/* 見出し */}
      <h2 className="heading-4">作り方</h2>

      {/* RecipeFormから受け取ったsteps配列を1要素ずつ取り出し、 */}
      {/* stepとindexを使ってStepRowを作り、 */}
      {/* 要素数分のStepRowを新しい配列として返している */}
      {steps.map((step, index) => (
        <StepRow
          // key：Reactが行同士を見分けるための目印。今は行番号を使っている
          key={index}
          // 以下はStepRowの作成に必要なprops
          index={index}
          text={step}
          onChangeText={(value) => onChangeText(index, value)}
          onRemove={() => onRemove(index)}
        />
      ))}

      {/* 追加ボタン */}
      <ActionButton
        type="button"
        variant="secondary"
        width="full"
        icon={<Plus size={18} />}
        onClick={onAdd}
      >
        作り方を追加
      </ActionButton>
    </section>
  );
}