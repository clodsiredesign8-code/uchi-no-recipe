// このコンポーネントはフォームの組み立てのみ担当
// 作成ページと編集ページの両方で使いまわせるようにpropsを設定
// DBとの通信処理は各ページ側で定義し、その関数をonSaveとして受け取る

import { useState } from "react";

// 料理名・ひとこと・メモ用
import { TextInput } from "../../../../components/common/Form/TextInput";
import { Textarea } from "../../../../components/common/Form/Textarea";
// 材料・作り方用
import { IngredientsSection } from "../Ingredients/IngredientsSection";
import { StepsSection } from "../Steps/StepsSection";
// 保存ボタン用
import { ActionButton } from "../../../../components/common/Button";

import defaultThumbnail from "../../../../assets/images/default-thumbnail.png";

import styles from "./RecipeForm.module.css";

// =================================== ここからコンポーネント関数 =========================
export function RecipeForm({
  // ------------------ 設置ページより受け取るprops -------------
  // 初期の入力値
  initialValues, 
  // ボタン押下時の処理
  onSave, 
  // ボタンのラベル
  submitLabel
}) {
  // ========================================== 準備 ========================================
  
  // -----------------------　準備1:変化する値をuseStateで管理 ------------------------
  // useStateを使ってそれぞれのvalueを状態変数として管理できるように定義
  // オプショナルチェーンはinitialValuesがなくてもエラーにならないようにするため
  // 料理名
  const [ title, setTitle ] = useState(initialValues?.title ?? "");
  // ひとこと
  const [ oneLine, setOneLine ] = useState(initialValues?.oneLine ?? "");
  // 材料
  const [ ingredients, setIngredients ] = useState(
    // ★最初に入れる入力値の材料配列の数が存在したら、その存在する配列を、しなければ1つの空欄の配列を入れる
    initialValues?.ingredients?.length ? initialValues.ingredients : [{ name: "", amount: ""}]
  );
  // 作り方
  const [steps, setSteps] = useState(
    initialValues?.steps?.length ? initialValues.steps : [""]
  );
  // メモ
  const [ memo, setMemo ] = useState(initialValues?.memo ?? "");
  // エラーメッセージ（必須項目がないときの）
  const [ titleError, setTitleError] = useState("");
  // 保存中かどうか
  const [ isSaving, setIsSaving ] = useState(false);

  // 画像関連
  // DBにアップロード処理をする、選択中のファイル
  const [ selectedImageFile, setSelectedImageFile ] = useState(null);
  // 作成画面中でプレビューに表示するためのURL
  const [ previewUrl, setPreviewUrl ] = useState(initialValues?.imageUrl ?? "");
  // 処理中のエラー
  const [ imageError, setImageError ] = useState("");
  // 画像を外したかどうか
  const [ isImageRemoved , setIsImageRemoved ] = useState(false);

  // ------------------　準備2:画像セクションの操作を定義 ---------------------
  // 2-1.画像が挿入された時の処理（プレビューに写す）
  function handleChangeImageFile(event) {
    // 処理1.選択した1枚目のファイルのFileデータをimageFileに入れる
    const imageFile = event.target.files[0]

    // 処理2.正常処理以外の処理を定義
    // 2-1.挿入されたものが何もなかったらなにも返さない
    if(!imageFile) {
      return;
    }

    // 2-2.形式やサイズが違ったらエラーを返す
    if (! ["image/jpeg", "image/png", "image/webp"].includes(imageFile.type)) {
      setImageError("画像はjpeg・png・webp形式のファイルを選んでください。");
      return;
    }

    if (imageFile.size > 5 * 1024 * 1024) {
      setImageError("画像は5MBまでのファイルを選んでください。");
      return;
    }

    // 処理3.どのエラーも起きなかったら、エラーメッセージを消し、
    // setSelectedImageFileで状態変数のselectedImageFile(選択中の画像）にimageFile（いま選択したもの）を入れる
      // →selectedImageFileは保存ボタン押下時にuploadRecipeImage関数に渡して、Storageへのアップロード処理で使う。
    setImageError("")
    setSelectedImageFile(imageFile);
    // 画像を外した状態もfalseにする
    setIsImageRemoved(false);

    // 処理4.もし、previewURLに何か入っていたら、先にブラウザの機能でそのURLをrevoke(無効)にする
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    
    // ★処理5.最後にブラウザにimageFileの一時的なURLを発行してもらい、
    // それをPreviewUrlにセットする（一時的にメモリに保管された選択中の画像のURL。リロードすると消える）
    setPreviewUrl(URL.createObjectURL(imageFile));
  }

  // 2-2.画像を外すボタンの処理
  function handleRemoveImage() {
    // プレビューと選択中の画像があれば、プレビューのURLを無効化する
    if (previewUrl && selectedImageFile) {
      URL.revokeObjectURL(previewUrl);
    }

    // 画像が外れにするにする
    setSelectedImageFile(null);
    setPreviewUrl("");
    setImageError("");
    setIsImageRemoved(true);
  }
  
  // ------------------　準備3:材料セクションのアクションボタンの操作を定義 ---------------------
  // 3-1.材料追加ボタン
  function handleAddIngredient() {
    setIngredients((currentIngredients) => [...currentIngredients,{ name: "", amount: ""}]);
  }
  // 3-2. 材料削除ボタン
  function handleRemoveIngredient(index) {
    setIngredients((currentIngredients) =>
    // ★filter：要素を1つずつ見て、条件に合うものだけを残した新しい配列を作る
    // 今回は要素そのものは使わず、第二引数の行番号だけを見る。消したい行番号以外の行番号の要素で新たな配列を作る
      currentIngredients.filter((_, currentIndex) => currentIndex !== index));
  }

  // 3-3.材料名変更操作
  function handleChangeIngredientName(index, value) {
    setIngredients((currentIngredients) =>
      // 現在の配列をもとにmapで新たな配列を作る
      currentIngredients.map((ingredient, currentIndex) =>
        // 指定されたindexと同じindexを持つ場合、スプレッド構文でnameがvalueに上書きされる。
        // indexが該当しなければそのまま
        // ★スプレッド構文で、同じ名前のプロパティは後ろで書いたもので上書きされる。
        currentIndex === index ? {...ingredient, name: value } : ingredient));
  }

  // 3-4.分量変更操作
  function handleChangeAmount(index, value) {
    setIngredients((currentIngredients) =>
      currentIngredients.map((ingredient, currentIndex) => 
        currentIndex === index ? {...ingredient, amount: value} : ingredient));
  }

  // ------------------------- 準備4:作り方セクションの操作を定義 --------------------------
  // 4-1.作り方追加ボタン
  function handleAddStep() {
    // スプレッド構文で配列に追加
    setSteps((currentSteps) => [...currentSteps, ""]);
  }

  // 4-2.作り方削除ボタン
  function handleRemoveStep(index) {
    setSteps((currentSteps) =>
      // 該当のindexでないもので新たな配列を作成
      currentSteps.filter((_, currentIndex) => currentIndex !== index)
    );
  }

  // 4-3.作り方変更操作
  function handleChangeStepText(index, value) {
    setSteps((currentSteps) =>
      // 変更された該当のindexだった場合、stepは文字列のためそのstep自体がvalueになる
      currentSteps.map((step, currentIndex) => currentIndex === index ? value : step));
  }

  // ---------------------　準備5:handleSubmit(保存ボタンを押したときの処理) ---------------------
  // formタグのonSubmitに設定した関数には送信イベントがeventとして渡される
  async function handleSubmit(event) {
    // 4-1.ブラウザ標準の「ページを再読み込みして送信する」を中止
    event.preventDefault();
    // 4-2.料理名が空または空白だけならエラーを出して止める
    if (!title.trim()) {
      setTitleError("料理名を入力してください");
      return;
    }
    // 4-3.料理名が記入されていたらエラーメッセージを空にする
    setTitleError("");

    // 4-4.材料の空白と空行を取り除く
    const cleanedIngredients = ingredients.map((ingredient) => ({
      name: ingredient.name.trim(),
      amount: ingredient.amount.trim(),
    }))
    // 空白を取り除いたオブジェクトingredientの配列にさらに材料名があるもののみのフィルターをかける
    // filterは→の先の戻り値がtrueのものだけで新しい配列を作成する
    .filter((ingredient) => ingredient.name);

    // 4-5.作り方の空行を取り除く
    // メソッドチェーンでtrimした新しい配列にした上で、filterをかけている
    const cleanedSteps = steps.map((step) => step.trim())
    // filterの条件はstepの値が存在すること
    .filter((step) => step);

    // 4-6.保存中を正にする
    setIsSaving(true);

    // ★4-7.親ページからpropsとして受け取った保存用の関数を呼び出す。
    // その際に引数としてtitleとoneLineとingredientsとstepsとmemoを渡す
    // titleは必須のためtrim処理を行い、titleの値としている
    try {
      await onSave({
       title: title.trim(),
       oneLine,
       ingredients: cleanedIngredients,
       steps: cleanedSteps,
       memo,
      //  選択中の画像をimageFileという名前にして渡す
       imageFile: selectedImageFile,
      //  画像が外された状態かどうかの情報
      isImageRemoved,
      }); 
    } finally {
      // 4-8.finally により上記の処理が失敗しても成功しても最後に必ず実行される
      setIsSaving(false);
    }
  }

  // ======================================= JSX =======================================
  return (
    // noValidateはブラウザ標準の入力チェックを中止
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* それぞれvalueは状態変数にして、中身が書き換わったら最新のものをvalueにする */}

      {/* レシピ画像 */}
      <div className={styles.imageField}>
        {/* プレビュー画像 */}
        <img
          className={styles.imagePreview}
          src={previewUrl || defaultThumbnail}
          alt="レシピ画像のプレビュー"
        />

        {/* 画像挿入ボタン */}
        <div className={styles.imageActions}>
          <label className={styles.imageEditButton} htmlFor="recipe-image">
            {previewUrl ? "レシピ画像を変更" : "レシピ画像を追加"}
          </label>

          {/* 画像を外すボタン */}
          { previewUrl && (
            <ActionButton 
              type="button"
              variant="text"
              width="content"
              onClick={handleRemoveImage}
            >
              画像を外す
            </ActionButton>
          )}
        </div>

        {/* 画像挿入インプット要素 */}
        <input
          id="recipe-image"
          className={styles.imageInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChangeImageFile}
        />

        {imageError && <p role="alert">{imageError}</p>}
      </div>
      
      {/* 料理名 */}
      <TextInput 
        label="料理名（20文字以内）"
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
        label="ひとこと（20文字以内）"
        name="oneLine"
        maxLength={20}
        placeholder="みりん少し多めが美味しい"
        value={oneLine}
        onChange={(event) => setOneLine(event.target.value)}     
      />

      {/* 材料 */}
      <IngredientsSection 
        ingredients={ingredients}
        onChangeName={handleChangeIngredientName}
        onChangeAmount={handleChangeAmount}
        onRemove={handleRemoveIngredient}
        onAdd={handleAddIngredient}
      />

      {/* 作り方 */}
      <StepsSection 
        steps={steps}
        onChangeText={handleChangeStepText}
        onRemove={handleRemoveStep}
        onAdd={handleAddStep}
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
      <ActionButton 
        type="submit"
        width="full" 
        disabled={isSaving}
      >
        {isSaving ? "保存中…" : submitLabel}
      </ActionButton>
    </form>
  );
}