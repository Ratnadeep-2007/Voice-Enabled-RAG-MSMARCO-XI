import React, { useState } from 'react';
import { NavigationTab } from './types';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { OverviewDashboard } from './components/OverviewDashboard';
import { LiveQueryView } from './components/LiveQueryView';
import { RetrievalExplorer } from './components/RetrievalExplorer';
import { EvaluationView } from './components/EvaluationView';
import { DatasetIndexView } from './components/DatasetIndexView';
import { SystemServicesView, ApiKeyModal } from './components/SystemServicesView';

export function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <OverviewDashboard onNavigate={setActiveTab} />;
      case 'live-query':
        return <LiveQueryView />;
      case 'retrieval-explorer':
        return <RetrievalExplorer />;
      case 'dataset':
      case 'vector-index':
        return <DatasetIndexView />;
      case 'benchmarks':
      case 'quality':
      case 'latency':
        return <EvaluationView />;
      case 'services':
        return <SystemServicesView onOpenApiModal={() => setIsApiModalOpen(true)} />;
      case 'api-config':
        return <SystemServicesView onOpenApiModal={() => setIsApiModalOpen(true)} />;
      default:
        return <OverviewDashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      {/* Fixed Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace */}
      <div className="main-wrapper">
        <TopBar 
          activeTab={activeTab} 
          onOpenApiModal={() => setIsApiModalOpen(true)} 
        />
        
        <main className="content-area">
          {renderTabContent()}
        </main>
      </div>

      {/* API Key Modal */}
      <ApiKeyModal 
        isOpen={isApiModalOpen || activeTab === 'api-config'} 
        onClose={() => {
          setIsApiModalOpen(false);
          if (activeTab === 'api-config') setActiveTab('services');
        }} 
      />
    </div>
  );
}

export default App;
