import { AppLayout } from '../../../components/layout/AppLayout/AppLayout';
import { PageHeading, PageTitle } from '../../../components/common/Heading';

import styles from './MyPage.module.css';

export function MyPage() {
  return (
    <AppLayout>
      <div className={styles.page}>
        <PageHeading
          title={<PageTitle variant="simple">マイページ</PageTitle>}
        />
      </div>
    </AppLayout>
  );
}
