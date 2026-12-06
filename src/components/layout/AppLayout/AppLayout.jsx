import { useState } from 'react';

import { Header } from '../Header/Header';
import { HamburgerMenu } from '../HamburgerMenu/HamburgerMenu';
import { Footer } from '../Footer/Footer';

import styles from './AppLayout.module.css';

export function AppLayout({children}) {
  // ハンバーガーメニューの開閉を状態管理
  // ヘッダーとハンバーガーメニューの両方で開閉情報をもとにするため親コンポーネントに設置
  const [ isMenuOpen, setIsMenuOpen ] = useState(false);

  // ハンバーガーメニューを開閉する関数を定義
  function handleMenuOpen() {
    setIsMenuOpen(true);
  }

  function handleMenuClose() {
    setIsMenuOpen(false);
  }

  // ------------------------ここからAppLayoutのJSX--------------------
  return(
    <div className={styles.appLayout}>
      {/* ヘッダー */}
      <Header 
        onMenuClick={handleMenuOpen}
      />

      {/* ハンバーガーメニュー */}
      <HamburgerMenu
        isMenuOpen={isMenuOpen}
        onMenuClose={handleMenuClose}
      />

      {/* コンテンツ部分 */}
      <main className={styles.main}>
        <div className={styles.container}>
          { children }
        </div>
      </main>

      {/* フッター */}
      <Footer />
    </div>
  );
}