// このコンポーネントはフォームの組み立てのみ担当
// 作成ページと編集ページの両方で使いまわせるようにpropsを設定
// DBとの通信処理は各ページ側で定義し、その関数をonSubmitとして受け取る

import { useState } from "react";

// 料理名・ひとこと・メモ用
import { TextInput } from "../../../../components/common/Form/TextInput";
import { Textarea } from "../../../../components/common/Form/Textarea";
// 材料・作り方用
import { IngredientsSection } from "../Ingredients/IngredientsSection";
import { StepsSection } from "../Steps/StepsSection";
// 保存ボタン用
import { ActionButton } from "../../../../components/common/Button";

import styles from "./RecipeForm.module.css";

// =================================== ここからコンポーネント関数 =========================
export function RecipeForm({
  // ------------------ 設置ページより受け取るprops -------------
  // 初期の入力値
  initialValues, 
  // ボタン押下時の処理
  onSubmit, 
  // ボタンのラベル
  submitLabel
}) {
  // =========================== 準備 =================================
  
  // -----------------------　準備1:useState ------------------------
  // useStateを使ってそれぞれのvalueを状態変数として管理できるように定義
  // オプショナルチェーンはinitialValuesがなくてもエラーにならないようにするため
  // 料理名
  const [ title, setTitle ] = useState(initialValues?.title ?? "");
  // ひとこと
  const [ oneLine, setOneLine ] = useState(initialValues?.oneLine ?? "");
  // 材料
  const [ ingredients, setIngredients ] = useState(
    initialValues?.ingredients ?? [{ name: "", amount: ""}]
  );
  // 作り方
  const [steps, setSteps] = useState(
    initialValues?.steps ?? [""]
  );
  // メモ
  const [ memo, setMemo ] = useState(initialValues?.memo ?? "");


  // ---------------------　準備2:handleSubmit(保存ボタンを押したときの処理) ---------------------
  // 必須項目のため未入力時のエラーメッセージを状態変数で管理
  const [ titleError, setTitleError] = useState("");

  // formタグのonSubmitに設定した関数には送信イベントがeventとして渡される
  function handleSubmit(event) {
    // 処理1.ブラウザ標準の「ページを再読み込みして送信する」を中止
    event.preventDefault();
    // 処理2.料理名が空または空白だけならエラーを出して止める
    if (!title.trim()) {
      setTitleError("料理名を入力してください");
      return;
    }
    // 処理3.料理名が記入されていたらエラーメッセージを空にする
    setTitleError("");
    // ★処理4.親ページからpropsとして受け取ったonSubmitに登録されている関数を呼び出す。
      // 作成か編集によってページごとに呼び出す関数が変わるのでここでは呼び出すだけ。
    // その際に引数としてtitleとoneLineとmemoを渡す
    // titleは必須のためtrim処理を行い、titleの値としている、他はキーと変数名が同じため、省略して書かれている
    onSubmit({
      title: title.trim(),
      oneLine,
      memo,
    });
  }

  // ======================================= JSX =======================================
  return (
    // noValidateはブラウザ標準の入力チェックを中止
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* それぞれvalueは状態変数にして、中身が書き換わったら最新のものをvalueにする */}
      
      {/* 料理名 */}
      <TextInput 
        label="料理名"
        name="title"
        required
        maxLength={20}
        placeholder="例：うちの卵焼き"
        value={title}
        onChange={(event) => { 
          setTitle(event.target.value);
          setTitleError("");
        }}
        error={titleError}
      />

      {/* ひとこと */}
      <TextInput 
        label="ひとこと"
        name="oneLine"
        maxLength={20}
        placeholder="みりん少し多めが美味しい"
        value={oneLine}
        onChange={(event) => setOneLine(event.target.value)}     
      />

      {/* 材料 */}
      <IngredientsSection 
        ingredients={ingredients}
        onChangeName={() => {}}
        onChangeAmount={() => {}}
        onRemove={() => {}}
        onAdd={() => {}}
      />

      {/* 作り方 */}
      <StepsSection 
        steps={steps}
        onChangeText={() => {}}
        onRemove={() => {}}
        onAdd={() => {}}
      />

      {/* メモ */}
      <Textarea 
        label="メモ"
        name="memo"
        rows={4}
        placeholder="料理のコツなど自由に記入できます。"
        value={memo}
        onChange={(event) => setMemo(event.target.value)}     
      />

      {/* 保存ボタン */}
      {/* デフォルトではtype=buttonなのでsubmitを指定し、
      formタグのonsubmit処理の契機になるようにしている */}
      <ActionButton type="submit">
        {submitLabel}
      </ActionButton>
    </form>
  );
}