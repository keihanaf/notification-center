import { ErrorBoundary } from '@/core/errors/ErrorBoundary';
import { NotificationProvider } from '@/features/notifications/context/NotificationContext';
import { NotificationList } from '@/features/notifications/components/NotificationList';
import { NotificationToast } from '@/features/notifications/components/NotificationToast';
import { NotificationStats } from '@/features/notifications/components/NotificationStats';
import { ThemeProvider } from './providers/ThemeProvider';
import { APP_CONFIG } from '@/core/config/constants';

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <NotificationProvider>
          <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300">
            {/* Header */}
            <header className="bg-base-100/50 backdrop-blur-lg border-b border-base-300">
              <div className="container mx-auto px-4 py-6">
                <h1 className="text-3xl font-bold text-primary">{APP_CONFIG.APP_NAME}</h1>
                <p className="text-sm text-base-content/70 mt-1">
                  Enterprise-grade notification management system
                </p>
              </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 max-w-6xl">
              {/* Stats Dashboard */}
              <div className="mb-8">
                <NotificationStats />
              </div>

              {/* Notification List */}
              <NotificationList />
            </main>

            {/* Toast Container */}
            <NotificationToast />

            {/* Footer */}
            <footer className="mt-16 py-6 text-center text-sm text-base-content/50">
              <p>Built with React 19, TypeScript, TailwindCSS & DaisyUI</p>
              <p className="mt-1">Following SOLID principles & Clean Architecture</p>
            </footer>
          </div>
        </NotificationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
