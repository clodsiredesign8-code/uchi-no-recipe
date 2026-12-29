import { useState } from "react";

import { ActionButton } from "../../components/common/Button";
import { LinkButton } from "../../components/common/Button";
import { TextInput } from "../../components/common/Form/TextInput";
import { Textarea } from "../../components/common/Form/Textarea";
import { ConfirmModal } from "../../components/common/ConfirmModal/ConfirmModal";
import { PageHeading, PageTitle } from "../../components/common/Heading";

import styles from "./ComponentsPage.module.css";

import { Link, Trash2, X } from "lucide-react";

export function ComponentsPage() {

  // モーダル用の状態管理変数
  const [ isModalOpen, setIsModalOpen ] = useState(false);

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
            <ActionButton variant="primary" width="full">プライマリー</ActionButton>
            <ActionButton variant="secondary" width="full">セカンダリー</ActionButton>
            <ActionButton variant="danger" width="full">デンジャー</ActionButton>
          </div>
          <ActionButton variant="recipe">レシピ<br />作成</ActionButton>
          <ActionButton variant="tertiary">ターシャリー</ActionButton>
          <ActionButton variant="text">テキストボタン</ActionButton>
        </div>
      </section>

      {/* 入力フォーム */}
      <section className={styles.section}>
        <h2 className={`heading-2`}>Form</h2>
        <div className={styles.formList}>
          <TextInput
            label="氏名"
            name="name"
            required="true"
            placeholder="氏名を入力してください"
          />

          {/* 複数設定ありのテキストボックス */}
          <TextInput
            label="氏名"
            labelSize="large"
            name="name"
            required="true"
            placeholder="氏名を入力してください"
            disabled="ture"
            error="ここは入力できません"
          />

          <Textarea
            label="メモ"
            name="memo"
            rows={4}
            placeholder="メモなど。長くなると文章量によって高さがのびる。"
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={`heading-2`}>Modal</h2>
        {/* モーダル */}
        <ActionButton
          type="button"
          variant="secondary"
          onClick={() => setIsModalOpen(true)}
        >
          モーダルを開く
        </ActionButton>

        <ConfirmModal 
          isOpen={isModalOpen}
          title="レシピを削除しますか?"
          message="このレシピを削除すると、元に戻せません。"
          cancelIcon={<X size={18} />}
          cancelLabel="キャンセル"
          confirmIcon={<Trash2 size={18} />}
          confirmLabel="削除する"
          onCancel={() => setIsModalOpen(false)}
          onConfirm={() => setIsModalOpen(false)}
          isConfirming={false}
        />
      </section>

      {/* その他 */}
      <section className={styles.section}>
        <h2 className={`heading-2`}>Heading</h2>
        
        <PageHeading 
          title={<PageTitle familyName="山田家" />}
          action={
            <LinkButton
              to={""}
              variant="secondary"
              width="content"
            >
              編集する
            </LinkButton>
          }
        />

        {/* シンプルなページタイトル */}
        <PageHeading
          title={
            <PageTitle
              variant="simple"
            >
              シンプルなページタイトル
            </PageTitle>}
        />


        {/* 今後見出しや本文を追加 */}
      </section>

      <LinkButton
        to={`/`}
      >
        TOPへ戻る
      </LinkButton>
    </main>
  );
}
