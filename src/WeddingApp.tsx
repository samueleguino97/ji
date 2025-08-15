import React, { useState, useEffect } from 'react';
import WeddingInvitation from './pages/WeddingInvitation';
import FullAdminPanel from './pages/FullAdminPanel';
import GiftGallery from './pages/GiftGallery';

const WeddingApp: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    // Handle navigation
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;

    window.history.pushState = function() {
      originalPushState.apply(window.history, arguments as any);
      setCurrentPath(window.location.pathname);
    };

    window.history.replaceState = function() {
      originalReplaceState.apply(window.history, arguments as any);
      setCurrentPath(window.location.pathname);
    };

    return () => {
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  // Simple client-side routing
  const renderPage = () => {
    switch (currentPath) {
      case '/admin':
        return <FullAdminPanel />;
      case '/regalos':
        return <GiftGallery onBack={() => navigate('/')} />;
      default:
        return <WeddingInvitation onNavigateToGifts={() => navigate('/regalos')} />;
    }
  };

  return renderPage();
};

export default WeddingApp;