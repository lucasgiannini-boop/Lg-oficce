# LG Office
Aplicación web instalable e independiente; se adapta a PC, celular y tablet en vertical u horizontal. Los archivos se guardan en IndexedDB del dispositivo y no se suben a un servidor de documentos.

- Planillas XLSX, XLS, CSV, TSV y ODS: celdas, fórmulas básicas y hojas múltiples. Exportación al formato de la planilla importada; CSV/TSV contienen solo la hoja activa. Tab avanza una columna, Enter una fila; se pueden pegar bloques de celdas.
- DOCX, ODT, TXT y Markdown: edición de texto; exportación DOCX (para ODT y DOCX) o texto (TXT/MD).
- PPTX y ODP: edición de títulos y textos, exportación PPTX.
- PDF: visualización y anotaciones al pie, exportación PDF.
- Compartir: menú nativo cuando el dispositivo admite compartir archivos, o descargar para adjuntar en correo y WhatsApp.

Los formatos complejos pueden variar al exportar; no se soportan macros, DOC/PPT antiguos ni edición del texto original de PDF. El archivo original no se modifica.

## Publicación
Proyecto existente e independiente: Cloudflare Worker `lg-office`, https://lg-office.acsports.workers.dev. Repositorio único: lucasgiannini-boop/Lg-oficce. GitHub Actions compila, prueba y publica automáticamente en el Worker existente `lg-office` al actualizar `main` o ejecutar el workflow manualmente. Configurar una sola vez los secretos del repositorio `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN`, con un token de cuenta con permiso Editor exclusivamente sobre el Worker `lg-office`. El token nunca se guarda en el código ni se comparte en mensajes. Si faltan los secretos, el workflow informa que la publicación queda pendiente y conserva un ZIP como respaldo; no se crea otro proyecto. No modificar otras aplicaciones ni sus credenciales.

`npm ci && npm run build && npm test` con Node 22. El script build genera el bundle, el worker PDF y actualiza la versión de caché. Las pruebas de interfaz verifican varias dimensiones con Chrome.
