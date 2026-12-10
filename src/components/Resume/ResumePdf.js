import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

/** pdf.js is heavy (~450 KB): it lives in its own chunk, loaded after the page itself. */
export default function ResumePdf({ file, scale }) {
  return (
    <Document file={file} className="flex justify-center" loading={null}>
      <Page pageNumber={1} scale={scale} renderTextLayer={false} renderAnnotationLayer={false} />
    </Document>
  );
}
