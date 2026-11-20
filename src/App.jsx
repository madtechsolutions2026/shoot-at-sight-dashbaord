import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import Overview from './pages/Overview';
import Clients from './pages/Clients';
import Quotations from './pages/Quotations';
import CalendarView from './pages/CalendarView';
import Invoices from './pages/Invoices';
import ModulePage from './pages/ModulePage';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview onNavigate={setActiveTab} />;
      case 'clients':
        return <Clients onNavigate={setActiveTab} />;
      case 'quotations':
        return <Quotations onNavigate={setActiveTab} />;
      case 'calendar':
        return <CalendarView onNavigate={setActiveTab} />;
      case 'invoices':
        return <Invoices onNavigate={setActiveTab} />;
      default:
        return <ModulePage moduleId={activeTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex print:bg-white print:block">
      {/* 216px Fixed Luxury Sidebar */}
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Main App Workspace (Left margin 216px to offset fixed sidebar, reset on print) */}
      <div className="flex-1 ml-[216px] print:ml-0 print:m-0 print:p-0 min-w-0 flex flex-col min-h-screen">
        <TopBar 
          activeTitle={activeTab} 
          onQuickAdd={() => setActiveTab('clients')}
        />

        <main className="flex-1 p-8 print:p-0 print:m-0 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
