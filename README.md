# LG Office
Aplicación web instalable e independiente; se adapta a PC, celular y tablet en vertical u horizontal. Los archivos se guardan en IndexedDB del dispositivo y no se suben a un servidor de documentos.

- Planillas XLSX, XLS, CSV, TSV y ODS: celdas, fórmulas básicas y hojas múltiples. Exportación al formato de la planilla importada; CSV/TSV contienen solo la hoja activa. Tab avanza una columna, Enter una fila; se pueden pegar bloques de celdas.
- DOCX, ODT, TXT y Markdown: edición de texto; exportación DOCX (para ODT y DOCX) o texto (TXT/MD).
- PPTX y ODP: edición de títulos y textos, exportación PPTX.
- PDF: visualización y anotaciones al pie, exportación PDF.
- Compartir: menú nativo cuando el dispositivo admite compartir archivos, o descargar para adjuntar en correo y WhatsApp.

Los formatos complejos pueden variar al exportar; no se soportan macros, DOC/PPT antiguos ni edición del texto original de PDF. El archivo original no se modifica.

## Publicación
Proyecto existente e independiente: Cloudflare Worker `lg-office`, https://lg-office.acsports.workers.dev. Repositorio único: lucasgiannini-boop/Lg-oficce. GitHub Actions genera el ZIP LG-Office-Cloudflare al pasar las pruebas. Para actualizar el mismo Worker, usar Nueva implementación y cargar ese paquete compilado. No crear otro proyecto. La automatización de la publicación requiere configurar una credencial limitada exclusivamente a este Worker.

`npm ci && npm run build && npm test` con Node 22. El script build genera el bundle, el worker PDF y actualiza la versión de caché. Las pruebas de interfaz verifican varias dimensiones con Chrome.
