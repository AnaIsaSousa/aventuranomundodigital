
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import TheoryPage from './pages/TheoryPage';
import KidsPage from './pages/KidsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import TeacherPage from './pages/TeacherPage';
import FamilyPage from './pages/FamilyPage';
import RobotEdu from './components/RobotEdu';
import { PageId } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('home');

  // Handle Hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'theory', 'kids', 'activities', 'teacher', 'family'].includes(hash)) {
        setActivePage(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (id: PageId) => {
    setActivePage(id);
    window.location.hash = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <HomePage onPageChange={handlePageChange} />;
      case 'theory': return <TheoryPage />;
      case 'kids': return <KidsPage />;
      case 'activities': return <ActivitiesPage />;
      case 'teacher': return <TeacherPage />;
      case 'family': return <FamilyPage />;
      default: return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <Layout activePage={activePage} onPageChange={handlePageChange}>
      {renderPage()}
      <RobotEdu />
    </Layout>
  );
};

export default App;
