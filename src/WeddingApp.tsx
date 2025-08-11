import React, { useState, useEffect } from 'react';
import WeddingInvitation from './pages/WeddingInvitation';
import FullAdminPanel from './pages/FullAdminPanel';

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

  // Simple client-side routing
  const renderPage = () => {
    switch (currentPath) {
      case '/admin':
        return <FullAdminPanel />;
      default:
        return <WeddingInvitation />;
    }
  };

  return renderPage();
};

export default WeddingApp;