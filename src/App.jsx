import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';

import { LoginPage } from './pages/Login/LoginPage';
import { RecipeListPage } from './pages/RecipeList/RecipeListPage';
import { ComponentsPage } from './pages/Dev/ComponentsPage';


function App() {
  // ログイン状態と状態変化の関数を定義
  const [ isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin() {
    setIsLoggedIn(true);
  }

  function handleLogout() {
    setIsLoggedIn(false);
  }

  // ページ内のURLと作成ページをリンクさせている（リアクトルーターの機能）
  return (
    <BrowserRouter>
      <Routes>
        {/* ログインページ */}
        <Route 
          path='/' 
          element={<LoginPage />}
        />

        {/* レシピ一覧ページ */}
        <Route path='/recipes' element={<RecipeListPage />} />

        {/* 開発用コンポーネントページ */}
        <Route
          path='/dev/components'
          element={<ComponentsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App
