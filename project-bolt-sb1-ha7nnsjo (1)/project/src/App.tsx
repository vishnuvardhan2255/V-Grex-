import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import UploadProducts from './components/UploadProducts';

type View = 'dashboard' | 'upload' | 'events' | 'orders' | 'analytics' | 'messages' | 'settings';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'upload':
        return <UploadProducts />;
      case 'dashboard':
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <Header />

      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />

        <main className="flex-1 ml-64 mt-16 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
