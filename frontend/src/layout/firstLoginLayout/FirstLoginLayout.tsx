import { Navigate, Outlet } from 'react-router-dom';
import styles from './FirstLoginLayout.module.scss';
import Logo from '../../reusableComponents/logo/Logo';
import Text from '../../reusableComponents/text/Text';
import { useAuth } from '../../hooks/useAuth';
import { RoutePath } from '../../common/enums/routePath';

const FirstLoginLayout = () => {
  const { user } = useAuth();
  if (user?.organizationId) {
    return <Navigate to={RoutePath.DASHBOARD} replace />;
  }
  return (
    <div className={styles.firstLoginLayout}>
      <header className={styles.authPageLayoutHeader}>
        <Logo />
        <Text type="secondary">Demo App v. 1.0</Text>
      </header>
      <Outlet />
    </div>
  );
};

export default FirstLoginLayout;
