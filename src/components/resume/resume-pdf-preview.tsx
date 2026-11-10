"use client";

import { useEffect, useRef, useState } from "react";

type PreviewStatus = "waiting" | "loading" | "ready" | "error";

import type { PDFDocumentProxy } from "pdfjs-dist/build/pdf.mjs";

/**
 * Draws the PDF with pdf.js onto canvases. Unlike embedded PDF viewers, this works in
 * every browser, and it loads only when the preview is about to scroll into view.
 */
export function ResumePdfPreview({ src, title }: { src: string; title: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<PreviewStatus>("waiting");

  useEffect(() => {
    const node = container.current;
    if (!node) return;

    let cancelled = false;
    let pdfDocument: PDFDocumentProxy | undefined;
    let renderTasks: { cancel: () => void }[] = [];
    let resizeTimer: number | undefined;
    let renderedWidth = 0;

    async function drawPages() {
      const pdfjs = await import("pdfjs-dist/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();

      renderTasks.forEach((task) => task.cancel());
      renderTasks = [];
      node!.replaceChildren();
      setStatus("loading");

      pdfDocument ??= await pdfjs.getDocument(src).promise;
      const width = node!.clientWidth;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      renderedWidth = width;

      for (let number = 1; number <= pdfDocument.numPages; number++) {
        const page = await pdfDocument.getPage(number);
        if (cancelled) return;

        const natural = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({
          scale: (width / natural.width) * pixelRatio,
        });
        const canvas = window.document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${(width / natural.width) * natural.height}px`;
        canvas.className = "resume-pdf-page";
        canvas.setAttribute("role", "img");
        canvas.setAttribute(
          "aria-label",
          `${title}, page ${number} of ${pdfDocument.numPages}`,
        );
        node!.appendChild(canvas);

        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas 2D context is unavailable");
        const task = page.render({ canvasContext: context, viewport, canvas });
        renderTasks.push(task);
        await task.promise;
      }
      if (!cancelled) setStatus("ready");
    }

    function fail(error: unknown) {
      if (
        cancelled ||
        (error instanceof Error && error.name === "RenderingCancelledException")
      )
        return;
      console.error("Resume preview failed", error);
      setStatus("error");
    }

    // Start only when the preview is close to the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        drawPages().catch(fail);
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);

    // Redraw at the new width once resizing settles.
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (pdfDocument && node.clientWidth !== renderedWidth) drawPages().catch(fail);
      }, 250);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(resizeTimer);
      renderTasks.forEach((task) => task.cancel());
      void pdfDocument?.destroy();
    };
  }, [src, title]);

  return (
    <div className="resume-pdf" data-status={status}>
      <div ref={container} className="resume-pdf-pages" />
      {status !== "ready" && (
        <p className="resume-pdf-message" role="status">
          {status === "error"
            ? "The preview couldn’t load. Use the download button to view the resume."
            : "Loading preview…"}
        </p>
      )}
    </div>
  );
}
