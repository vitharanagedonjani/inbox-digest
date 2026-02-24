import { createFileRoute } from '@tanstack/react-router';
import { useAuth } from '@/lib/auth';
import { LoginPage } from '@/components/LoginPage';
import { Dashboard } from '@/components/Dashboard';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { user, accessToken } = useAuth();

  if (!user || !accessToken) {
    return <LoginPage />;
  }

  return <Dashboard />;
}
