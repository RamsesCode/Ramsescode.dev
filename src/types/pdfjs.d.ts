// pdf.js ships its types for the main entry, but not for the browser build path used here.
declare module "pdfjs-dist/build/pdf.mjs" {
  export * from "pdfjs-dist/types/src/pdf";
}
