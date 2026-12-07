import { AppLayout } from '../../../components/layout/AppLayout/AppLayout';

import styles from './MyPage.module.css';

export function MyPage() {
  return (
    <AppLayout>
      <div className={styles.page}>
        <h1>マイページ（開発中）</h1>
      </div>
    </AppLayout>
  );
}
