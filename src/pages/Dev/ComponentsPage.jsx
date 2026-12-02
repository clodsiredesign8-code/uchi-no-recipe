import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input/Input";
import styles from "./ComponentsPage.module.css";

export function ComponentsPage() {
  return(
    <main className={styles.container}>
     <header className={styles.header}>
        <h1 className="heading-1">Components</h1>
        <p>UIコンポーネントの一覧・確認</p>
      </header>

      {/* ボタン */}
      <section className={styles.section}>
        <h2 className={`heading-2`}>Buttons</h2>

        <div className={styles.buttonList}>
          <div className={styles.buttonFullWidth}>
            <Button variant="primary">プライマリー</Button>
            <Button variant="secondary">セカンダリー</Button>
            <Button variant="danger">デンジャー</Button>
          </div>
          <Button variant="recipe">レシピ<br />作成</Button>
          <Button variant="tertiary">ターシャリー</Button>
          <Button variant="text">テキストボタン</Button>
        </div>
      </section>


      {/* 入力フォーム */}
      <section className={styles.section}>
        <h2 className={`heading-2`}>Form</h2>
        <div className={styles.formList}>
          <Input
            label="氏名"
            name="name"
            required="true"
            placeholder="氏名を入力してください"
          />

          {/* 色々設定ありのテキストボックス */}
          <Input
            label="氏名"
            labelSize="large"
            name="name"
            required="true"
            placeholder="氏名を入力してください"
            disabled="ture"
            error="ここは入力できません"
          />
        </div>
        
      </section>

      {/* タイポグラフィ */}
      <section className={styles.section}>
        <h2 className={`heading-2`}>Typography</h2>

        {/* 今後見出しや本文を追加 */}
      </section>
    </main>
  );
}