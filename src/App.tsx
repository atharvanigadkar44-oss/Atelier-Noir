import { useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NavigationShell } from './components/ui/NavigationShell';
import { InquiryModal } from './components/custom/InquiryModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { JournalDetailPage } from './pages/JournalDetailPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { StudioPage } from './pages/StudioPage';
import { InquirePage } from './pages/InquirePage';
import { DevComponentsPage } from './pages/DevComponentsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RouterProvider, useRouter } from './lib/router';

gsap.registerPlugin(ScrollTrigger);

function RouteView() {
  const { pathname } = useRouter();
  const [modalState, setModalState] = useState<{ open: boolean; defaultType?: string }>({
    open: false
  });

  const openInquiry = useCallback((defaultType?: string) => {
    setModalState({ open: true, defaultType });
  }, []);

  const closeInquiry = useCallback(() => {
    setModalState(prev => ({ ...prev, open: false }));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => clearTimeout(timer);
  }, [pathname]);

  let content: React.ReactNode;
  if (pathname === '/') {
    content = <HomePage onOpenInquiry={openInquiry} />;
  } else if (pathname === '/projects') {
    content = <ProjectsPage onOpenInquiry={openInquiry} />;
  } else if (pathname.startsWith('/projects/')) {
    const slug = pathname.slice('/projects/'.length);
    content = <ProjectDetailPage slug={slug} onOpenInquiry={openInquiry} />;
  } else if (pathname.startsWith('/journal/')) {
    const slug = pathname.slice('/journal/'.length);
    content = <JournalDetailPage slug={slug} />;
  } else if (pathname === '/experience') {
    content = <ExperiencePage />;
  } else if (pathname === '/studio') {
    content = <StudioPage onOpenInquiry={openInquiry} />;
  } else if (pathname === '/inquire') {
    content = <InquirePage />;
  } else if (pathname === '/dev/components') {
    content = <DevComponentsPage />;
  } else {
    content = <NotFoundPage />;
  }

  return (
    <NavigationShell onOpenInquiry={() => openInquiry()}>
      {content}
      <InquiryModal
        open={modalState.open}
        onClose={closeInquiry}
        defaultProjectType={modalState.defaultType}
      />
    </NavigationShell>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <RouteView />
    </RouterProvider>
  );
}
