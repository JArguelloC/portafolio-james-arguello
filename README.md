# Portafolio Profesional — James Rafael Argüello Cabrera

Landing page interactiva e informativa de portafolio profesional creada con **HTML5, CSS3 y JavaScript puro** (sin dependencias de compilación).

## Estructura del proyecto

```text
PortafolioJamesArguello_19_12_2026/
├── index.html                  # Estructura semántica y contenido principal
├── styles.css                  # Sistema de diseño (modo oscuro/claro, responsivo)
├── script.js                   # Galerías interactivas, lightbox, filtros, ES/EN
├── assets/
│   ├── profile/
│   │   └── james-arguello.jpg  # Retrato profesional optimizado
│   ├── habitat/                # 4 capturas reales de Hábitat EC
│   └── bocadoo/                # 7 capturas reales de Bocadoo (Comensal + Restaurante/POS)
└── README.md
```

## Funcionalidades incluidas
- **Tema Oscuro / Claro** persistente (`localStorage`).
- **Selector de idioma ES / EN** para reclutadores locales e internacionales.
- **Hábitat EC**: visor interactivo tipo navegador con sus 4 capturas, arquitectura de los 5 microservicios (enlaces a cada repo en GitHub) y demo en vivo (`https://habitat-ec.vercel.app`).
- **Bocadoo**: mockup interactivo de smartphone con filtros (**Todas (7)**, **Comensal (3)**, **Restaurante (4)**) y carrusel.
- **Lightbox a pantalla completa** con navegación por teclado (`←`, `→`, `Esc`).
- **Filtros por categoría** en la sección de GitHub y logros (incluye **SecuTag — 1.er Lugar SONDA Tech Challenge 2026**).
- **Copiar correo y teléfono** con un clic y notificación visual.

## Cómo abrirlo localmente
- Haz doble clic en `index.html` desde el Explorador de Archivos, o usa la extensión **Live Server** en VS Code.

## Cómo publicarlo gratis en internet
1. **GitHub Pages**: Crea un repositorio público (ej. `portafolio` o `JArguelloC.github.io`), sube estos archivos y activa *Settings → Pages → Deploy from branch (`main`)*.
2. **Vercel / Netlify**: Arrastra la carpeta o conecta el repositorio de GitHub; se despliega automáticamente sin configurar `build command`.

> **Privacidad:** Por seguridad, no se incluyó tu número de cédula/identificación del CV en la página pública.
