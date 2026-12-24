import React, { useState, useRef, lazy, Suspense } from 'react';
import StatusBar from './components/StatusBar';
import HomeScreen from './components/HomeScreen';
import DesktopOS from './components/DesktopOS';
import SplashScreen from './components/SplashScreen';

const ProjectsApp = lazy(() => import('./components/apps/ProjectsApp'));
const CertificatesApp = lazy(() => import('./components/apps/CertificatesApp'));
const HobbiesApp = lazy(() => import('./components/apps/HobbiesApp'));
const AboutModal = lazy(() => import('./components/apps/AboutModal'));
const ContactModal = lazy(() => import('./components/apps/ContactModal'));
const CVModal = lazy(() => import('./components/apps/CVModal'));

export default function App() {
  const [activeApp, setActiveApp] = useState(null); // null = Home / Desktop
  const [showSplash, setShowSplash] = useState(true);
  const [batterySaver, setBatterySaver] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2200);
  };

  const handleExternalLink = (linkObj) => {
    showToast(linkObj.toastMessage || `Membuka ${linkObj.label}...`);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (!isMobile) {
      window.open(linkObj.url, '_blank', 'noopener,noreferrer');
      return;
    }

    if (linkObj.id === 'gmail') {
      window.location.href = `mailto:${linkObj.handle}`;
      return;
    }

    if (linkObj.appUrl) {
      let openedApp = false;
      const markOpened = () => {
        if (document.hidden) openedApp = true;
      };
      document.addEventListener('visibilitychange', markOpened);
      window.addEventListener('pagehide', markOpened, { once: true });

      window.location.href = linkObj.appUrl;

      setTimeout(() => {
        document.removeEventListener('visibilitychange', markOpened);
        if (!openedApp && !document.hidden) {
          window.location.href = linkObj.url;
        }
      }, 900);
      return;
    }

    // Direct navigation lets iOS Universal Links / Android App Links open TikTok & GitHub apps if installed
    window.location.href = linkObj.url;
  };

  const handleBatteryClick = () => {
    setBatterySaver((prev) => {
      const next = !prev;
      showToast(next ? 'Mode Charging Aktif (100%)' : 'Baterai Optimal (98%)');
      return next;
    });
  };

  return (
    <main className="min-h-[100dvh] w-full">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-11 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1D1D1F]/90 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-white shadow-lg whitespace-nowrap animate-toast-in"
        >
          {toastMessage}
        </div>
      )}

      {/* Desktop View: Authentic macOS Desktop Experience */}
      <DesktopOS
        activeApp={activeApp}
        setActiveApp={setActiveApp}
        batterySaver={batterySaver}
        onBatteryClick={handleBatteryClick}
        onExternalLink={handleExternalLink}
        onShowToast={showToast}
      />

      {/* Mobile View: Full 100dvh iOS Home Screen */}
      <div
        className={`relative flex md:hidden flex-col h-[100dvh] w-full overflow-hidden ${
          activeApp === null ? 'bg-ios-dark-wallpaper' : 'bg-[#F5F5F7]'
        }`}
        aria-label="Smartphone Portofolio Asri Hartini"
      >
        {activeApp === null && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#120917]/65 via-[#120917]/48 to-[#120917]/55"
          />
        )}
        <StatusBar
          onBatteryClick={handleBatteryClick}
          batterySaver={batterySaver}
          lightText={activeApp === null}
        />

        <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
          {activeApp === null && (
            <HomeScreen
              onOpenApp={setActiveApp}
              onExternalLink={handleExternalLink}
            />
          )}

          <Suspense fallback={null}>
            {activeApp === 'project' && (
              <ProjectsApp
                onBack={() => setActiveApp(null)}
                onShowToast={showToast}
              />
            )}

            {activeApp === 'sertifikat' && (
              <CertificatesApp onBack={() => setActiveApp(null)} />
            )}

            {activeApp === 'hobi' && (
              <HobbiesApp onBack={() => setActiveApp(null)} />
            )}

            {activeApp === 'about' && (
              <AboutModal
                onBack={() => setActiveApp(null)}
                onOpenProjects={() => setActiveApp('project')}
              />
            )}

            {activeApp === 'cv' && <CVModal onBack={() => setActiveApp(null)} />}

            {activeApp === 'contact' && (
              <ContactModal
                onBack={() => setActiveApp(null)}
                onShowToast={showToast}
                onExternalLink={handleExternalLink}
              />
            )}
          </Suspense>
        </div>
      </div>
    </main>
  );
}
