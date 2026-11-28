import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Loading from '../app/components/ui/Loading';

// While a login is required, _app.tsx shows the login page here instead, so
// this only runs once there's someone who may see the dashboard.
export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loading />
    </div>
  );
}
