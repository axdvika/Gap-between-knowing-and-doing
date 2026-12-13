import { Layout } from './components/Layout';
import { AppProvider, useApp } from './context/AppContext';
import { ActivityRunnerPage } from './pages/ActivityRunnerPage';
import { AdminPage } from './pages/AdminPage';
import { DashboardPage } from './pages/DashboardPage';
import { LibraryPage } from './pages/LibraryPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { PathwayPage } from './pages/PathwayPage';
import { PracticesPage } from './pages/PracticesPage';
import { ProgressPage } from './pages/ProgressPage';
import { ReflectionsPage } from './pages/ReflectionsPage';

function AppRoutes() {
  const { onboarded, route } = useApp();

  if (!onboarded) {
    return <OnboardingPage />;
  }

  return (
    <Layout>
      {route.page === 'dashboard' && <DashboardPage />}
      {route.page === 'pathway' && <PathwayPage />}
      {route.page === 'library' && <LibraryPage />}
      {route.page === 'activity' && (
        <ActivityRunnerPage key={route.id ?? 'none'} activityId={route.id} />
      )}
      {route.page === 'reflections' && <ReflectionsPage />}
      {route.page === 'practices' && <PracticesPage />}
      {route.page === 'progress' && <ProgressPage />}
      {route.page === 'admin' && <AdminPage />}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
