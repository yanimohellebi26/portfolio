import React, { Suspense, lazy, useEffect, useState } from "react";
import { AiOutlineDownload } from "react-icons/ai";
import pdf from "../../Assets/CV.pdf";
import { useLanguage } from "../../context/LanguageContext";
import "../GlobalFuturistic.css";

const ResumePdf = lazy(() => import("./ResumePdf"));
// A4 page in PDF points: the preview area is reserved up-front so nothing jumps when it renders.
const PAGE = { w: 595, h: 842 };

function ResumeNew() {
  // Read the viewport width on the first render: starting from a desktop default and fixing it
  // after mount made the reserved preview area shrink by ~800 px on phones, and the background
  // halos (positioned in % of the section) jumped with it (CLS 0.7 on mobile).
  const [width] = useState(() => (typeof window === "undefined" ? 1200 : window.innerWidth));
  const { language } = useLanguage();

  // The PDF viewer (pdf.js, ~450 KB) is mounted once the page has painted and the browser is
  // idle: downloading and parsing it during the first render delayed the download button,
  // which is the page's Largest Contentful Paint on phones.
  const [showPdf, setShowPdf] = useState(false);
  useEffect(() => {
    if (typeof window.requestIdleCallback !== "function") {
      const timer = setTimeout(() => setShowPdf(true), 200);
      return () => clearTimeout(timer);
    }
    const id = window.requestIdleCallback(() => setShowPdf(true), { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }, []);

  const buttonLabel = language === "fr" ? "Télécharger le CV" : "Download CV";
  const scale = width > 786 ? 1.5 : 0.55;
  // Same box as the rendered page (A4 ratio, shrunk like the page on narrow screens): shown
  // until the page is drawn, so the preview area keeps its size throughout the loading.
  const placeholder = (
    <div
      className="animate-pulse rounded-xl bg-white/[0.06]"
      style={{ width: Math.round(PAGE.w * scale), maxWidth: "100%", aspectRatio: `${PAGE.w} / ${PAGE.h}` }}
      aria-label={language === "fr" ? "Chargement de l’aperçu du CV" : "Loading résumé preview"}
    />
  );

  return (
    <section className="section-futuristic" id="resume">
      {/* Effets de fond */}
      <div className="floating-light floating-light-1" />
      <div className="floating-light floating-light-2" />
      <div className="cyber-grid-bg" />
      
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center lg:px-8">
        <a 
          href={pdf} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-futuristic-global animate-rise"
        >
          <AiOutlineDownload className="text-lg" /> {buttonLabel}
        </a>
        
        <div className="glass-card-futuristic w-full overflow-hidden p-3 animate-fade-in-delay sm:p-6">
          <div className="flex justify-center">
            {showPdf ? (
              <Suspense fallback={placeholder}>
                <ResumePdf file={pdf} scale={scale} placeholder={placeholder} />
              </Suspense>
            ) : (
              placeholder
            )}
          </div>
        </div>
        
        <a 
          href={pdf} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-futuristic-global animate-fade-in-delay"
        >
          <AiOutlineDownload className="text-lg" /> {buttonLabel}
        </a>
      </div>
    </section>
  );
}

export default ResumeNew;
