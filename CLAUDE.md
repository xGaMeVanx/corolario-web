# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

Landing de una sola página para **Corolario** (consultoría y comercialización de TI). Sitio **estático** puro: HTML + CSS + JS vainilla, **sin build, sin dependencias, sin framework**. No hay `package.json`, ni bundler, ni gestor de paquetes — editar los archivos equivale a editar lo que se sirve.

## Desarrollo y despliegue

```powershell
# Vista local (cualquier servidor estático sirve; abrir index.html también funciona)
python -m http.server 8000      # -> http://localhost:8000

# Despliegue en IIS (PowerShell COMO ADMINISTRADOR, desde la raíz del repo)
.\deploy-iis.ps1                                    # -> http://localhost:8080
.\deploy-iis.ps1 -Port 80 -HostHeader "corolario.net"
```

No hay tests, lint ni paso de compilación.

## Arquitectura y decisiones que afectan a cualquier cambio

- **Doble destino de despliegue: IIS y GitHub Pages.** Por eso todas las referencias a recursos internos (`css/`, `js/`, `assets/`, enlaces de navegación `#ancla`) **deben ser rutas relativas**, nunca absolutas con `/`. Una ruta que empiece por `/` rompe en GitHub Pages (que sirve desde un subpath). Mantener esta regla al añadir imágenes, scripts o enlaces.
- **Excepción:** las URLs de Open Graph y `og:image` en `index.html` sí son absolutas (`https://corolario.net/...`) a propósito — los crawlers sociales las necesitan completas. No convertirlas a relativas.
- **`web.config` solo aplica a IIS**, no a GitHub Pages. Define documento por defecto, tipos MIME (`.webp`, `.woff2`), caché larga de estáticos, cabeceras de seguridad y el *fallback* de 404 → `index.html`. Cambios equivalentes para GitHub Pages no tienen dónde configurarse; tenerlo presente al depender de comportamiento del servidor.
- **`deploy-iis.ps1` copia solo lo que sirve el sitio**, excluyendo `.git`, `.gitignore`, `deploy-iis.ps1`, `README.md` y ahora también `CLAUDE.md`. Si se añade un archivo de solo-proyecto (no servible), añadirlo al array `$exclude` del script (línea ~42).

## Sistema de marca v2.0 — oscuro (fuente de verdad: `css/styles.css`)

Tema **oscuro corporativo** con motivo de **grafo** (nodos/aristas). Los colores viven como variables CSS en `:root` (`--bg #090E20`, `--ink #0A1024`, `--azul #3A63FF`, `--azul-br #6E90FF`, `--verde #36D6A6`, texto `--t1/--t2/--t3`). **Usar las variables, no hex literales**, al estilar nuevos elementos. El verde es solo para detalles (nodo del logo, puntos vivos), el azul es el color de acción. Tipografías vía Google Fonts: Sora (display) e Inter (texto).

El isotipo es un **triángulo SVG inline** (tres círculos + tres líneas, uno de los círculos en verde `#36D6A6`) que se repite en header y footer dentro de `index.html`; no es un archivo de imagen. Si cambia la marca, editar ambas copias del SVG.

## JavaScript

`js/main.js` es una IIFE sin dependencias: menú móvil, año dinámico del footer, `.solid` del header al hacer scroll y el **fondo animado del hero** (red de nodos en `<canvas id="net">`). El canvas respeta `prefers-reduced-motion` (se congela), se pausa fuera de pantalla (IntersectionObserver) y al ocultar la pestaña, y escala al `devicePixelRatio`. Mantenerlo sin dependencias ni estado global.
