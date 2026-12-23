import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { AuthProvider } from './contexts/AuthContext.jsx'
import { supabase } from './lib/supabaseClient.js'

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
