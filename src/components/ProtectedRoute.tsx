'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    // Small delay to allow localStorage to load in context
    const checkAuth = setTimeout(() => {
      if (!isAuthenticated && !localStorage.getItem('mockPan')) {
        router.push('/');
      }
    }, 100);
    return () => clearTimeout(checkAuth);
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1c2b59]"></div>
      </div>
    );
  }

  return <>{children}</>;
}
