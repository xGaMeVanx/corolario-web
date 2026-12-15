# Corolario — Sitio web

Landing de una página para **Corolario**, empresa de consultoría y comercialización de
Tecnologías de la Información (Ecommerce · Consultoría · IT).

Sitio **estático** (HTML/CSS/JS, sin dependencias ni build) pensado para alojarse en **IIS**.

## Estructura

```
corolario-web/
├─ index.html          Página principal (una sola página)
├─ web.config          Configuración de IIS (default doc, caché, compresión, cabeceras)
├─ css/styles.css      Estilos (sistema de marca Corolario v1.0)
├─ js/main.js          Menú móvil + año dinámico
├─ assets/
│  ├─ img/             Favicons, OG image, hero, patrón
│  └─ logos/           Logotipos del kit de marca
└─ deploy-iis.ps1      Despliegue automático en IIS (ejecutar como administrador)
```

## Sistema de marca

| Color            | Hex       | Uso                 |
|------------------|-----------|---------------------|
| Tinta            | `#10243E` | Primario / fondos   |
| Verde QED        | `#3C8C6E` | Acentos             |
| Hueso            | `#F2EFE9` | Fondo claro         |
| Grafito          | `#454B54` | Texto secundario    |
| Coral            | `#E8623D` | Llamadas a la acción|

**Tipografías (Google Fonts):** Fraunces (display), Inter (texto), JetBrains Mono (datos).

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
