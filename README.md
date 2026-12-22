# Christian Collado — Web personal y portfolio

Publicación personal y portfolio de Christian Collado, periodista tecnológico y director de Andro4all en La Razón.

- **Web publicada (GitHub Pages):** https://ccollador.github.io/Christian-Web-2027/

## Cómo actualizar contenidos y fotos

1. **Textos, artículos, vídeos, aparatos y enlaces:** edita únicamente `data/content.js`.
2. **Imágenes reales:**
   - Retrato de portada: `assets/retrato-christian.jpg`
   - Artículos y vídeos: `assets/work/`
   - Dispositivos de *En mi mesa*: `assets/desk/`
3. Haz commit y push a `main`: GitHub Pages actualizará la web automáticamente en unos segundos (incluye `.nojekyll` para servir los archivos estáticos directamente).

## Vista previa en local

```bash
python3 -m http.server 8000
```

Y abre `http://localhost:8000`.
