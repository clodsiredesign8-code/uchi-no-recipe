import { Button } from "../../components/common/Button";
import styles from "./ComponentsPage.module.css";

export function ComponentsPage() {
  return(
    <>
      <section>
        <h1 className={`heading-1`}>ボタン</h1>
        <Button variant="primary">プライマリー</Button>
        <Button variant="secondary">セカンダリー</Button>
        <Button variant="danger">デンジャー</Button>
        <Button variant="recipe">レシピ作成</Button>
        <Button variant="tertiary">ターシャリー</Button>
        <Button variant="text">テキストボタン</Button>
      </section>
    </>
  );
}