import React, { useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PointerLight from "./components/PointerLight";
import Chatbot from "./components/Chatbot/Chatbot";
import ScrollToTop from "./components/ScrollToTop";
import CommandPalette from "./components/CommandPalette";
import PageMeta from "./components/PageMeta";
import NotFound from "./components/NotFound";
import ProjectPage from "./components/Projects/ProjectPage";
import { SITE_URL, person } from "./data/profile";
import { addressIn } from "./data/addresses";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import LanguageRouter from "./context/LanguageRouter";
import { ThemeProvider } from "./context/ThemeContext";
import { aliases, pages } from "./routes";

/**
 * Routes wrapped in a keyed container so a page change gets a short fade.
 * The landing page is not faded: it would sit at opacity 0 while it first paints.
 */
function AnimatedRoutes() {
  const location = useLocation();
  const { language } = useLanguage();
  const landingPath = useRef(location.pathname);
  const navigated = useRef(false);
  if (location.pathname !== landingPath.current) navigated.current = true;
  return (
    <div key={location.pathname} className={navigated.current ? "page-enter" : undefined}>
      {/* On paper the header and the footer are gone: the sheet still says whose it is and where it comes from. */}
      {location.pathname !== "/" && (
        <p className="page hidden pt-6 text-[0.9rem] text-soft print:block">
          {person.name}, {SITE_URL.replace(/^https?:\/\//, "")}
          {addressIn(language, location.pathname.replace(/\/+$/, ""))}
        </p>
      )}
      <Routes location={location}>
        {Object.entries(pages).map(([path, Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="/project/:id" element={<ProjectPage />} />
        {Object.entries(aliases).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LanguageRouter>
          <Navbar />
          <ScrollToTop />
          <PageMeta />
          <main id="main-content" tabIndex={-1} className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <PointerLight />
          <Chatbot />
          <CommandPalette />
        </LanguageRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
