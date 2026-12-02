import { Button } from "../../components/common/Button";
import styles from "./ComponentsPage.module.css";

export function ComponentsPage() {
  return(
    <>
      <section>
        <h1 className={`heading-1`}>ボタン</h1>
        <Button variant="primary">プライマリー</Button>
        <Button variant="secondary">セカンダリー</Button>
        <Button variant="secondary">デンジャー</Button>
        <Button variant="secondary">レシピ</Button>
        <Button variant="secondary">ターシャリー</Button>
        <Button variant="secondary">テキスト</Button>
      </section>
    </>
  );
}