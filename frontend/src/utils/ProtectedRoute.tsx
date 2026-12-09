import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { RoutePath } from '../common/enums/routePath';
import { Spin } from 'antd';
import { UserRole } from '../common/enums/userRoles';

interface Props {
  canBeAuthorized: boolean;
  canBeUnauthorized: boolean;
  role?: UserRole;
}

const ProtectedRoute = ({
  canBeAuthorized,
  canBeUnauthorized,
  role,
}: Props) => {
  const { isAuthorized, isLoading } = useAuth();
  if (isLoading) {
    return <Spin fullscreen />;
  }
  if (canBeAuthorized && !canBeUnauthorized) {
    if (isAuthorized) {
      return <Outlet />;
    } else {
      return <Navigate to={RoutePath.SIGN_IN} replace />;
    }
  }
  if (canBeAuthorized && !canBeUnauthorized) {
    if (role === UserRole.ADMIN && isAuthorized) {
      return <Outlet />;
    } else {
      return <Navigate to={RoutePath.SIGN_IN} replace />;
    }
  }
  if (!canBeAuthorized && canBeUnauthorized) {
    if (isAuthorized) {
      return <Navigate to={RoutePath.DASHBOARD} replace />;
    } else {
      return <Outlet />;
    }
  }

  return <div></div>;
};

export default ProtectedRoute;
