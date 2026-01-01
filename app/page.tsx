'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import Onboarding from '@/components/Onboarding';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const profile = useStore((state) => state.profile);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black">
      {!profile ? <Onboarding /> : <Dashboard />}
    </main>
  );
}

