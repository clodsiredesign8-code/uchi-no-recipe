import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';

import styles from './AppLayout.module.css';

export function AppLayout({ 
  children,
  onMenuClick,
}) {
  return(
    <div className={styles.appLayout}>
      {/* ヘッダー */}
      <Header 
        onMenuClick={onMenuClick}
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