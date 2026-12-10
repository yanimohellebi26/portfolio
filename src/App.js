import React, { Suspense, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIBackground from "./components/AIBackground";
import Chatbot from "./components/Chatbot/Chatbot";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import CommandPalette from "./components/CommandPalette";
import PageMeta from "./components/PageMeta";
import NotFound from "./components/NotFound";
import BackToTop from "./components/BackToTop";
import { LanguageProvider } from "./context/LanguageContext";
import { pages, preloadAllWhenIdle } from "./routes";

/**
 * Routes wrapped in a keyed container so each page change gets a short fade-in.
 * The first page is not faded: it would sit at opacity 0 while it first paints,
 * which delays Largest Contentful Paint on the landing page.
 */
function AnimatedRoutes() {
  const location = useLocation();
  const landingPath = useRef(location.pathname);
  const navigated = useRef(false);
  if (location.pathname !== landingPath.current) navigated.current = true;
  return (
    <div key={location.pathname} className={navigated.current ? "page-enter" : undefined}>
      <Routes location={location}>
        {Object.entries(pages).map(([path, Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  // Pages are code-split; fetch the others once the first one is idle so navigation is instant.
  useEffect(() => {
    preloadAllWhenIdle();
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <AIBackground />
        <div className="relative flex min-h-screen flex-col bg-transparent">
          <Navbar />
          <ScrollToTop />
          <PageMeta />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-accent border-t-transparent" />
                </div>
              }
            >
              <AnimatedRoutes />
            </Suspense>
          </main>
          <Footer />
          <BackToTop />
          <Chatbot />
          <CommandPalette />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
