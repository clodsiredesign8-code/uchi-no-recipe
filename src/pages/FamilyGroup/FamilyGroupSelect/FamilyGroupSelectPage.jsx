import { AppLayout } from '../../../components/layout/AppLayout/AppLayout';
import { PageHeading, PageTitle } from '../../../components/common/Heading';

import styles from './FamilyGroupSelectPage.module.css';

export function FamilyGroupSelectPage() {
  return (
    <AppLayout>
      <div className={styles.page}>
        <PageHeading
          title={<PageTitle variant="simple">家族グループ選択</PageTitle>}
        />
      </div>
    </AppLayout>
  );
}
