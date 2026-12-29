import { AppLayout } from '../../../components/layout/AppLayout/AppLayout';
import { PageHeading, PageTitle } from '../../../components/common/Heading';

import styles from './FamilyGroupPage.module.css';

export function FamilyGroupPage() {
  return (
    <AppLayout>
      <div className={styles.page}>
        <PageHeading
          title={<PageTitle variant="simple">家族グループ</PageTitle>}
        />
      </div>
    </AppLayout>
  );
}
