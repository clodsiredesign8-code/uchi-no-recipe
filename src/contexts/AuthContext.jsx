// ここはログイン状態を規定して共有する掲示板（コンテキスト）

import { createContext, useState } from "react";

// まず掲示板を作る(掲示板の中身の初期状態は空)
export const AuthContext = createContext(null);

// メイン関数の作成：AuthProviderつまり認証情報提供コンポーネントを作成
// 引数としてchildrenを設定し、このコンポーネントの子要素に提供されるようになる
export function AuthProvider({children}) {

  // 1.ログイン状態をuseStateで管理するための設定
  const [ isLoggedIn, setIsLoggedIn] = useState(false);

  // 2.今回認証できる正のアカウント情報
  const guestEmail = import.meta.env.VITE_GUEST_EMAIL;
  const guestPassword = import.meta.env.VITE_GUEST_PASSWORD;

  // 3.loginという関数を定義（アカウント情報が正しいかどうかで正誤を返す関数）
  function login(email, password) {
    // 5-1.準備：渡された引数が正のアカウント情報と完全一致している状態isValidを定義
    const isValid =
      email === guestEmail && password === guestPassword;
    
    // 5-2.isValidの真偽によってlogin関数の返す値を変える条件分岐
    if(isValid === true) {
      setIsLoggedIn(true);
      return true;
    } else {
      return false;
    };
  };

  // 4.ログアウト関数を定義
  function logout() {
    setIsLoggedIn(false);
  }

  // 5.valueつまり掲示板に載せる情報（共有するもの）を定義
  const authValue = {
    // 共有事項その1：isLoggedInという状態変数
    isLoggedIn,
    // その2：ここで定めだlogin関数とlogout関数
    login,
    logout
  }

  // ===================ここからようやくこの関数の返すものを記述===============
  // これを記述することでAuthContextで囲まれた中の子要素で
  // isLoggedin,login,logout関数が使えるようになる
  return(
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
}
