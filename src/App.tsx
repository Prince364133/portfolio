import React, { useState, useEffect } from 'react';
import { Navbar, MainTab } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CorporatePage } from './pages/CorporatePage';
import { VenturesPage } from './pages/VenturesPage';
import { ProjectsCatalogPage } from './pages/ProjectsCatalogPage';
import { CompanyPage } from './pages/CompanyPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MainTab | 'company' | 'project'>('overview');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('saavik');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('kridaz');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Helper to parse hash route (e.g., #/company/saavik, #/project/kridaz, #/about)
  const parseHashRoute = () => {
    const hash = window.location.hash.replace('#/', '').replace('#', '').trim();
    if (!hash) {
      setActiveTab('overview');
      return;
    }

    if (hash.startsWith('company/')) {
      const companyId = hash.replace('company/', '');
      setSelectedCompanyId(companyId);
      setActiveTab('company');
    } else if (hash.startsWith('project/')) {
      const projectId = hash.replace('project/', '');
      setSelectedProjectId(projectId);
      setActiveTab('project');
    } else if (['overview', 'about', 'corporate', 'ventures', 'projects'].includes(hash)) {
      setActiveTab(hash as MainTab);
    } else {
      setActiveTab('overview');
    }
  };

  // Sync state on hash change & on initial load
  useEffect(() => {
    parseHashRoute();
    const handleHashChange = () => parseHashRoute();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectCompany = (companyId: string) => {
    const cleanId = companyId.replace('company-', '');
    setSelectedCompanyId(cleanId);
    setActiveTab('company');
    window.location.hash = `/company/${cleanId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (projectId: string) => {
    const cleanId = projectId.replace('project-', '');
    setSelectedProjectId(cleanId);
    setActiveTab('project');
    window.location.hash = `/project/${cleanId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: MainTab) => {
    setActiveTab(tab);
    window.location.hash = `/${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCorporate = () => {
    handleTabChange('corporate');
  };

  const handleBackToHome = () => {
    handleTabChange('overview');
  };

  const isMainTab = typeof activeTab === 'string' && ['overview', 'about', 'corporate', 'ventures', 'projects'].includes(activeTab);

  const renderView = () => {
    switch (activeTab) {
      case 'about':
        return <AboutPage onViewAudit={() => handleSelectCompany('saavik')} />;

      case 'corporate':
        return <CorporatePage onSelectCompany={handleSelectCompany} />;

      case 'ventures':
        return <VenturesPage onSelectCompany={handleSelectCompany} />;

      case 'projects':
        return <ProjectsCatalogPage onSelectProject={handleSelectProject} />;

      case 'company':
        return (
          <CompanyPage 
            companyId={selectedCompanyId}
            onBack={handleBackToCorporate}
            onSelectProject={handleSelectProject}
          />
        );

      case 'project':
        return (
          <ProjectDetailPage 
            projectId={selectedProjectId}
            onBack={handleBackToCorporate}
            onBackToHome={handleBackToHome}
          />
        );

      case 'overview':
      default:
        return (
          <HomePage 
            onSelectCompany={handleSelectCompany}
            onNavigateTab={handleTabChange}
          />
        );
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '1.5rem 0' }}>
      
      {/* Ambient Background Glow Orbs */}
      <div className="ambient-bg">
        <div className="glow-orb glow-orb-1"></div>
        <div className="glow-orb glow-orb-2"></div>
      </div>

      <div className="container">
        {/* Render Navbar Header ONLY on Main Tabs */}
        {isMainTab && (
          <Navbar 
            activeTab={activeTab as MainTab}
            onTabChange={handleTabChange}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {/* Main View Content */}
        <main style={{ flex: 1 }}>
          {renderView()}
        </main>
      </div>

    </div>
  );
};

export default App;
