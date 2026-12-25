import { useCallback, useEffect, useState } from 'react';
import { getStoredUser, logoutDemo, type User } from '@/store/auth';
import type { PageId } from '@/types/nav';
import { tokenStorage } from '@/services/api';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ItemsPage } from '@/pages/ItemsPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';

export default function App() {
  const [user, setUser] = useState<User | null>(() => getStoredUser());
  const [page, setPage] = useState<PageId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo({ top: 0 });
  }, [page]);

  const handleLogout = useCallback(() => {
    logoutDemo();
    tokenStorage.clear();
    setUser(null);
    setPage('dashboard');
  }, []);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Sidebar
        active={page}
        open={sidebarOpen}
        user={user}
        onNavigate={setPage}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="lg:pl-72">
        <Topbar currentPage={page} user={user} onOpenMenu={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
          <div key={page} className="animate-fade-in">
            {page === 'dashboard' && <DashboardPage user={user} onNavigate={setPage} />}
            {page === 'items' && <ItemsPage />}
            {page === 'reports' && <ReportsPage />}
            {page === 'settings' && <SettingsPage user={user} onLogout={handleLogout} />}
          </div>
        </main>
      </div>
    </div>
  );
}
