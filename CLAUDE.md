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

## Sistema de marca (fuente de verdad: `css/styles.css`)

Los colores viven como variables CSS en `:root` (`--tinta #10243E`, `--verde #3C8C6E`, `--hueso #F2EFE9`, `--grafito #454B54`, `--coral #E8623D`). **Usar las variables, no hex literales**, al estilar nuevos elementos. Tipografías vía Google Fonts: Fraunces (display), Inter (texto), JetBrains Mono (datos).

El isotipo es un **triángulo SVG inline** (tres círculos + tres líneas, uno de los círculos en verde) que se repite en header y footer dentro de `index.html`; no es un archivo de imagen. Si cambia la marca, editar ambas copias del SVG.

## JavaScript

`js/main.js` es una IIFE mínima: solo el toggle del menú móvil y el año dinámico del footer. Mantenerlo sin dependencias y sin estado global.
