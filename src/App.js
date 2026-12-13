import React, { useRef } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot/Chatbot";
import ScrollToTop from "./components/ScrollToTop";
import CommandPalette from "./components/CommandPalette";
import PageMeta from "./components/PageMeta";
import NotFound from "./components/NotFound";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { aliases, pages } from "./routes";

/**
 * Routes wrapped in a keyed container so a page change gets a short fade.
 * The landing page is not faded: it would sit at opacity 0 while it first paints.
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
        <Router>
          <Navbar />
          <ScrollToTop />
          <PageMeta />
          <main id="main-content" tabIndex={-1} className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <Chatbot />
          <CommandPalette />
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
