# Corolario — Sitio web

Landing de una página para **Corolario**, empresa de consultoría y comercialización de
Tecnologías de la Información (Ecommerce · Consultoría · IT).

Sitio **estático** (HTML/CSS/JS, sin dependencias ni build) pensado para alojarse en **IIS**.

## Estructura

```
corolario-web/
├─ index.html          Página principal (una sola página)
├─ web.config          Configuración de IIS (default doc, caché, compresión, cabeceras)
├─ css/styles.css      Estilos (sistema de marca Corolario v2.0 — oscuro)
├─ js/main.js          Menú móvil, año dinámico, header y fondo animado
├─ assets/
│  ├─ img/             Favicons, OG image, hero, patrón
│  └─ logos/           Logotipos del kit de marca
└─ deploy-iis.ps1      Despliegue automático en IIS (ejecutar como administrador)
```

## Sistema de marca (v2.0 — oscuro corporativo)

| Color          | Hex       | Uso                          |
|----------------|-----------|------------------------------|
| Fondo          | `#090E20` | Fondo global                 |
| Tinta          | `#0A1024` | Superficies / hero           |
| Azul eléctrico | `#3A63FF` | Acción primaria / acentos    |
| Azul claro     | `#6E90FF` | Acento secundario / enlaces  |
| Verde QED      | `#36D6A6` | Nodo del logo / detalle vivo |
| Texto          | `#F3F6FF` | Titulares (texto claro)      |

El motivo visual es un **grafo** (nodos y aristas): el fondo animado del hero, el
icono y la sección de proceso comparten ese lenguaje. Reserva el verde para detalles.

**Tipografías (Google Fonts):** Sora (display) e Inter (texto).

## Desarrollo local

Al ser estático, basta abrir `index.html` en el navegador, o servirlo:

```powershell
# Con Python (si está instalado)
python -m http.server 8000
# -> http://localhost:8000
```

## Despliegue en IIS

Abre **PowerShell como administrador** en esta carpeta y ejecuta:

```powershell
.\deploy-iis.ps1
```

Crea el sitio **Corolario** en `http://localhost:8080` sin tocar el *Default Web Site*.
Para publicar en el puerto 80 o con un dominio, ver los parámetros del script.

## Contacto de la empresa

- Web: corolario.net
- Email: marioar@corolario.net
- Tel: +52 55 1385 8177
