import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { AuthProvider } from './contexts/AuthContext.jsx'
import { supabase } from './lib/supabaseClient.js'
// import { createRecipe } from './lib/recipesApi.js'

import { App } from './App.jsx'

import './index.css'

// ================supabase接続確認用(DBカリキュラム3章4)====================
// コンソールにエラーが出なければsupabaseを正しく実行できていることがわかる
// const { data, error } = await supabase.auth.getSession()
// console.log('Supabase接続確認', data.session, error)


// =========Reactプロジェクトで表示するための設定===========
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);

// ===============保存処理確認用（DBカリキュラム5章3）=========
// // createRecipeを実行した結果をconsoleに出力
// const savedRecipe = await createRecipe( {
//   title: "うちの卵焼き（保存テスト用）",
//   oneLine: "まずは保存確認",
//   ingredients: [
//     { name: "卵", amount: "2個" },
//     { name: "砂糖", amount: "小さじ1" },
//   ],
//   steps: ["卵を溶く", "フライパンで焼く"],
//   memo: "createRecipeの動作確認です。",
// });

// console.log("保存できたレシピ",savedRecipe)