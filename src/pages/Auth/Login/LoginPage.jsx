import { useState, useContext } from "react";
import { useNavigate } from "react-router";

import { AuthContext } from "../../../contexts/AuthContext";

import { PageTitle } from "../../../components/common/PageTitle/PageTitle";
import { ActionButton, LinkButton } from "../../../components/common/Button";
import { TextInput } from "../../../components/common/Form/TextInput";
import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";

import styles from "./LoginPage.module.css"; 

// =================ここからログインページの関数コンポーネント====================
export function LoginPage() {
  // 準備1：このページで使う必要なものをそれぞれ用意
  const navigate = useNavigate();
  // AuthContextからlogin関数(アカウント情報の正誤判定関数）を取得
  const { login } = useContext(AuthContext);

  // 準備2：このページで変化する値をuseStateで管理
  // 入力されたアドレス、PWとそれに応じたエラーメッセージ
  const [ email, setEmail ] = useState("");
  const [ password, setPassword ] = useState("");
  const [ loginError, setLoginError ] = useState("");
  const [ isDevelopmentModalOpen, setIsDevelopmentModalOpen ] = useState(true);

  // --------------ログインボタン押下時の関数を定義--------------
  function handleLogin() {
    // 掲示板から持ってきたlogin関数を実行した結果を代入
    // つまりここでhandleLoginを実行することでlogin関数が実行され、
    // AuthContextに書かれているようにsetIsLoggedInが実行されて、
    // アカウント情報が登録と一致していれば、isLoggedInがfalseからtrueになる
    const loginCheck = login(email, password);

    // 正誤結果によるこのページの挙動を定義
    if (loginCheck === true) {
      setLoginError("");
      // ここでURL"/recipes"になるとApp.jsxで定義したRouteの中身が発動して
      // isLoggedInの状態がtrueなのでRecipeListPageが表示される
      navigate("/recipes");
    } else {
      setLoginError("メールアドレスまたはパスワードが正しくありません")
    }
  }

  // 開発用ページへ遷移用のハンドラー関数（最終的には消す）
  function handleComponents() {
    navigate('/dev/components')
  }


  // =========================ここからJSX=====================
  return(
    <AppLayout>
      <div className={styles.loginPage}>

        {/* 開発状況モーダル */}
        {isDevelopmentModalOpen && (
          <div className={styles.modalBackdrop}>
            <section className={styles.statusModal}>
              <h2 id="development-status-title" className={styles.modalTitle}>
                開発状況
              </h2>
              <p className={styles.modalDate}>
                最終更新：<time dateTime="2026-12-27">2026.12.27</time>
              </p>
              <p className={styles.modalProgress}>
                進捗：レシピ作成と閲覧機能を実装しました<br/>
                ハンバーガーメニューのレシピ作成ボタンより作成すると詳細と一覧で確認できます
              </p>
              <p>詳しい開発状況はGitHubのREADMEをご覧ください</p>
              <a
                className={styles.githubLink}
                href="https://github.com/clodsiredesign8-code/uchi-no-recipe/blob/main/README.md"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub README
              </a>
              <ActionButton
                type="button"
                width="full"
                onClick={() => setIsDevelopmentModalOpen(false)}
              >
                アプリを見る
              </ActionButton>
            </section>
          </div>
        )}


        {/* ページタイトル */}
        <PageTitle />

        <section className={styles.developmentNote} aria-label="アプリの開発状況">
          <p>
            現在はフロントエンド試作中です。
          </p>
        </section>

        {/* ログインフォーム */}
        <section className={styles.loginSection}>
          {/* メールアドレス */}
          <TextInput
            label="メールアドレス"
            labelSize="large"
            type="email"
            name="email"
            // 表示内容は状態変数emailの値
            value={email}
            // 入力内容が変わったら、入力欄の最新の値にemailのstateを更新する
            onChange={(event) => setEmail(event.target.value)}
            placeholder="メールアドレスを入力"
          />

          {/* パスワード */}
          <TextInput
            label="パスワード"
            labelSize="large"
            type="password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="パスワードを入力"
            error={loginError}
          />
          {/* ログインボタン */}
          <ActionButton variant="primary" width="full" onClick={handleLogin}>
            ログイン
          </ActionButton>
          
          {/* PW忘れ */}
          <LinkButton to="">
            パスワードをお忘れの方はこちら
          </LinkButton>
        </section>

        <section>
          <p>開発用アカウント情報</p>
          <p>メールアドレス：test@mail.com</p>
          <p>パスワード：recipe</p>
        </section>

        <section className={styles.registrationSection}>
          <h2 className={`heading-2`}>初めてご利用の方</h2>
          <LinkButton to="" variant="secondary" width="full">
            アカウント登録
          </LinkButton>
        </section>

        <ActionButton variant="text" onClick={handleComponents}>開発用コンポーネントページ</ActionButton>
      </div>
    </AppLayout>
  );
}
