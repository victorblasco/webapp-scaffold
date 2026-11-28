import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../app/contexts/AuthContext';
import Loading from '../app/components/ui/Loading';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    // Only redirect when authenticated and not loading
    if (!isLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading while checking auth or redirecting
  if (isLoading || isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  // LoginPage will be shown by _app.tsx when not authenticated
  return null;
}
