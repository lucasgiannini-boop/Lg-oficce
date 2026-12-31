# LG Office
Aplicación web instalable independiente, adaptada a tablets y PC, en orientación vertical u horizontal. Los archivos se guardan en IndexedDB de cada dispositivo; no se suben a un servidor de documentos.

- Planillas XLSX, XLS, CSV y ODS: edición de celdas y fórmulas básicas, varias hojas, formato básico y exportación XLSX. Intro avanza una fila, Tab una columna, y se pueden pegar bloques de celdas.
- Documentos DOCX/TXT: edición de texto y formatos básicos, exportación DOCX.
- Presentaciones PPTX: edición de títulos y texto, exportación PPTX.
- PDF: visualización y anotaciones, exportación PDF.
- Compartir mediante el menú nativo de Android cuando el navegador admite compartir archivos, o mediante descarga para adjuntar en correo y WhatsApp.

**Limitaciones:** no es un sustituto completo de Excel o WPS; los formatos complejos pueden variar al exportar. No soporta macros. El archivo original no se modifica.

## Cloudflare Pages
Conectar exclusivamente este repositorio al proyecto de Pages, rama main. Framework: None. Build command: `npm run build`. Build output directory: `dist`. Node.js 22 (archivo .node-version). El build genera el bundle y el worker PDF, y asigna una versión de caché basada en los archivos de la aplicación.

## Desarrollo
`npm ci && npm run build && npm test`.
