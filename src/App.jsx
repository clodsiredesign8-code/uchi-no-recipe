// React関連機能の読み込み
import { useContext } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router';

// 掲示板の読み込み
import { AuthContext } from './contexts/AuthContext'

// 各ページの読み込み
import { LoginPage } from './pages/Auth/Login/LoginPage';
import { RecipeListPage } from './pages/Recipes/RecipeList/RecipeListPage';
import { RecipeCreatePage } from './pages/Recipes/RecipeCreate/RecipeCreatePage';
import { MyPage } from './pages/Account/MyPage/MyPage';
import { FamilyGroupSelectPage } from './pages/FamilyGroup/FamilyGroupSelect/FamilyGroupSelectPage';
import { FamilyGroupPage } from './pages/FamilyGroup/FamilyGroup/FamilyGroupPage';
import { ComponentsPage } from './pages/Dev/ComponentsPage';

export function App() {
  // AuthContextのisLoggedinを使うことを宣言
  const { isLoggedIn } = useContext(AuthContext);

  return (
  // ページ内のURLと作成ページをリンクさせている（リアクトルーターの機能）
    <BrowserRouter>
      <Routes>

        {/* ログインページ */}
        <Route 
          path='/' 
          element={<LoginPage />}
        />

        {/* レシピ一覧ページ */}
        <Route path='/recipes'
          // 表示内容をログイン状態の真偽で変えている
          element={
            isLoggedIn ? (
              // 正の場合レシピ一覧ページを表示
              <RecipeListPage />
            ) : (
              // 誤の場合トップページを表示
              <Navigate to="/" replace />)
          }
        />
        {/* レシピ作成ページ */}
        <Route path='/recipes/create'
          element={ isLoggedIn ? (<RecipeCreatePage/>) : (<Navigate to="/" replace/>)}
        />

        {/* マイページ */}
        <Route
          path='/mypage'
          element={
            isLoggedIn ? (
              <MyPage />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* 家族グループ選択ページ */}
        <Route
          path='/family-groups/select'
          element={
            isLoggedIn ? (
              <FamilyGroupSelectPage />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* 家族グループページ */}
        <Route
          path='/family-groups'
          element={
            isLoggedIn ? (
              <FamilyGroupPage />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />


        {/* 開発用コンポーネントページ */}
        <Route
          path='/dev/components'
          element={<ComponentsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}
