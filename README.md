# SportX · Campaña web "Muévete en verde"

Sitio estático (HTML + CSS + JavaScript, sin dependencias ni frameworks) para la nueva línea ecológica de SportX.
Proyecto académico de la electiva Diseño de Medios Digitales (UNIMINUTO).

## Estructura

```
index.html      Página principal (SEO, JSON-LD, secciones de la campaña)
styles.css      Estilos (responsive, accesible, sin librerías)
main.js         Comparador antes/después, menú activo y año del pie
gracias.html    Página de confirmación del formulario
404.html        Página de error
robots.txt      Reglas para buscadores
sitemap.xml     Mapa del sitio
netlify.toml    Cabeceras y caché (Netlify)
img/            Logotipos, productos (WebP + JPG), storyboard, favicon, imagen Open Graph
video/          Cápsula de 28 s y video educativo (MP4) con sus portadas
```

## 1. Antes de publicar: reemplaza el dominio

En `index.html`, `robots.txt` y `sitemap.xml` aparece el texto **`sportxalan.netlify.app`**.
Reemplázalo por tu dominio real (por ejemplo `sportx-campana.netlify.app`).

En VS Code: `Ctrl+Shift+H` (Buscar y reemplazar en archivos) → buscar `sportxalan.netlify.app`.
(Si usas GitHub Pages, el dominio será `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`; en ese caso las rutas
`/img/...` de `404.html` deben ajustarse al subdirectorio.)

## 2. Opciones de despliegue

### Netlify (recomendada: soporta el formulario de la lista de lanzamiento)

1. Entra a https://app.netlify.com/drop e inicia sesión.
2. Arrastra la **carpeta** del sitio (no el .zip) a la zona de carga.
3. Cambia el nombre del sitio en _Site configuration → Change site name_.
4. Los envíos del formulario aparecen en _Forms_.

### GitHub Pages

1. Sube la carpeta a un repositorio nuevo.
2. _Settings → Pages → Deploy from a branch → main / (root)_.
3. El formulario no se procesará en GitHub Pages (usa Netlify o un servicio como Formspree).

### Vercel

1. Importa el repositorio en https://vercel.com/new (framework: _Other_, sin comando de build).
2. Despliega. El formulario no se procesa en Vercel por defecto.

## 3. Después de publicar

- Registra el sitio en **Google Search Console** y envía `sitemap.xml`.
- Revisa el rendimiento en **PageSpeed Insights** (https://pagespeed.web.dev/).
- Valida los datos estructurados con la **Prueba de resultados enriquecidos** de Google.
- (Opcional) Añade Google Analytics 4 o Microsoft Clarity en el `<head>` de `index.html`.

## Notas

- Las imágenes de producto provienen del caso de estudio (512 px originales); para una publicación real conviene usar originales de mayor resolución.
- La ficha de materiales de la línea está marcada como "próximamente": no se afirman datos de sostenibilidad que no estén verificados.
- SportX es una marca de caso de estudio; el pie de página lo indica.
