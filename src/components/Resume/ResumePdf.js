import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "./ResumePdf.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

/**
 * pdf.js is heavy (~450 KB): it lives in its own chunk, loaded after the page itself.
 * `placeholder` (same size as the rendered page) stays on screen while the document and
 * the page load, so the preview area never changes size (no layout shift).
 */
export default function ResumePdf({ file, scale, placeholder = null }) {
  return (
    <Document file={file} className="resume-pdf flex justify-center" loading={placeholder}>
      <Page
        pageNumber={1}
        scale={scale}
        loading={placeholder}
        renderTextLayer={false}
        renderAnnotationLayer={false}
      />
    </Document>
  );
}
