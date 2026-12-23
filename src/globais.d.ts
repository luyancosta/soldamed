/** Versão do app, injetada pelo Vite a partir do package.json. */
declare const __APP_VERSION__: string

// Versão minificada do pdf.js: mesmos tipos da completa.
declare module 'pdfjs-dist/legacy/build/pdf.min.mjs' {
  export * from 'pdfjs-dist'
}
