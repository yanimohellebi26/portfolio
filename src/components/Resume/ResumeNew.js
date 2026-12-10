import React, { Suspense, lazy, useEffect, useState } from "react";
import { AiOutlineDownload } from "react-icons/ai";
import pdf from "../../Assets/CV.pdf";
import { useLanguage } from "../../context/LanguageContext";
import "../GlobalFuturistic.css";

const ResumePdf = lazy(() => import("./ResumePdf"));
// A4 page in PDF points: the preview area is reserved up-front so nothing jumps when it renders.
const PAGE = { w: 595, h: 842 };

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const { language } = useLanguage();

  const buttonLabel = language === "fr" ? "Télécharger le CV" : "Download CV";
  const scale = width > 786 ? 1.5 : 0.55;

  useEffect(() => {
    setWidth(window.innerWidth);
  }, []);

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
          className="btn-futuristic-global animate-fade-in"
        >
          <AiOutlineDownload className="text-lg" /> {buttonLabel}
        </a>
        
        <div className="glass-card-futuristic w-full overflow-hidden p-6 animate-fade-in-delay">
          <div className="flex justify-center" style={{ minHeight: Math.round(PAGE.h * scale) }}>
            <Suspense
              fallback={
                <div
                  className="animate-pulse rounded-xl bg-white/[0.06]"
                  style={{ width: Math.round(PAGE.w * scale), height: Math.round(PAGE.h * scale), maxWidth: "100%" }}
                  aria-label={language === "fr" ? "Chargement de l’aperçu du CV" : "Loading résumé preview"}
                />
              }
            >
              <ResumePdf file={pdf} scale={scale} />
            </Suspense>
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
