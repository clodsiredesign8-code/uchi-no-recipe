import { Header } from '../Header/Header';
import styles from './AppLayout.module.css';

export function AppLayout({ 
  children,
  isLoggedIn = false,
  onMenuClick,
}) {
  return(
    <div className={styles.appLayout}>
      {/* ヘッダー */}
      <Header 
        isLoggedIn={isLoggedIn}
        onMenuClick={onMenuClick}
      />

      {/* コンテンツ部分 */}
      <main className={styles.main}>
        <div className="container">
          { children }
        </div>
      </main>

      {/* フッター */}
      <footer>

      </footer>
    </div>
  );
}