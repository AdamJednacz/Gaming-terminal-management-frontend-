import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from 'react-router-dom';
import HomeLayout from '../layout/homeLayout/HomeLayout';
import { RoutePath } from '../common/enums/routePath';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';
import LocationsPage from './LocationsPage';
import TerminalsPage from './TerminalsPage';
import IncidentsPage from './IncidentsPage';
import SettingsPage from './SettingsPage';
import AuthorizationPageLayout from '../layout/authLayout/AuthorizationPageLayout';
import RegisterPage from './RegisterPage';
import ProtectedRoute from '../utils/ProtectedRoute';
import { UserRole } from '../common/enums/userRoles';
import CreateOrganizationPage from './CreateOrganizationPage';
import OrganizationCodePage from './OrganizationCodePage';
import FirstLoginLayout from '../layout/firstLoginLayout/FirstLoginLayout';

// Dodać protected do protected route role żeby po zalogowaniu mógł wejść admin tylko do tworzenia organizacji a user o innej roli nie
// Po zalogowaniu usera przekierować go do strony gdzie będzie mógł wpisać kod organiuzacji i dopiero po wpisaniu kodu będzie mógł korzystać z aplikacji

export const routes: RouteObject[] = [
  // Dla niezalogowanych
  {
    element: (
      <ProtectedRoute canBeAuthorized={false} canBeUnauthorized={true} />
    ),
    children: [
      {
        element: <AuthorizationPageLayout />,
        children: [
          { path: RoutePath.SIGN_IN, element: <LoginPage /> },
          { path: RoutePath.SIGN_UP, element: <RegisterPage /> },
        ],
      },
    ],
  },

  {
    element: (
      <ProtectedRoute canBeAuthorized={true} canBeUnauthorized={false} />
    ),
    children: [
      {
        path: RoutePath.HOME,
        element: <HomeLayout />,
        children: [
          {
            index: true,
            element: <Navigate to={RoutePath.DASHBOARD} replace />,
          },
          { path: RoutePath.DASHBOARD, element: <DashboardPage /> },
          { path: RoutePath.LOCATIONS, element: <LocationsPage /> },
          { path: RoutePath.TERMINALS, element: <TerminalsPage /> },
          { path: RoutePath.INCIDENTS, element: <IncidentsPage /> },
          { path: RoutePath.SETTINGS, element: <SettingsPage /> },
        ],
      },

      {
        element: <FirstLoginLayout />,
        children: [
          {
            path: RoutePath.ORGANIZATION_CODE,
            element: <OrganizationCodePage />,
          },
          {
            element: (
              <ProtectedRoute
                canBeAuthorized={true}
                canBeUnauthorized={false}
                role={UserRole.ADMIN}
              />
            ),
            children: [
              {
                path: RoutePath.CREATE_ORGANIZATION,
                element: <CreateOrganizationPage />,
              },
            ],
          },
        ],
      },
    ],
  },

  { path: RoutePath.NOT_FOUND, element: <p>Not Found</p> },
];

export const router = createBrowserRouter(routes);
