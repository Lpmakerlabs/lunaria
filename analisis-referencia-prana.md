# Análisis de Referencia: Prana Pilates (`https://pranapilatesreformer.es/`)

> **Proyecto:** LUNARIA — Pilates y Bienestar  
> **Fecha de captura:** 2026-11-18  
> **Evidence ID (REA):** `ev_8d28703d950992ade90bf963ce3de15913f9752ff0bde20c4416171592ba9251`  
> **Entorno de captura:** Chromium `157.0.4341.60`, viewport `1280×720`

---

## 1. Arquitectura y Stack Observado en la Referencia
- **CMS y Maquetación:** WordPress (`7.1.5`) con tema **Hello Elementor** (`hello-elementor` + `hello-elementor-child`) y **Elementor 3.32.4** + **Elementor Pro**.
- **Plugins detectados:**
  - Diseño/UI: `elementskit-lite`, `jet-elements`, `jet-engine`, `jet-woo-product-gallery`, `skyboot-custom-icons-for-elementor`.
  - SEO: **Rank Math**.
  - Privacidad/Cookies: **Complianz GDPR/CCPA** (`complianz-gdpr`, modo `opt-in`).
  - Conversión/Social: `click-to-chat-for-whatsapp` (botón flotante), `wp-google-places-review-slider`, `captcha-for-contact-form-7`.
- **Infraestructura:** Respuesta `200 OK` con caché `x-litespeed-cache`.
- **Integraciones externas:** Vídeo de YouTube embebido en portada, embudo externo en **Systeme.io**, enlaces a **Google Maps** y redes sociales (Instagram/Facebook).

---

## 2. Rendimiento y Red
- **120 peticiones** en la carga inicial (`41` CSS, `38` JS, `15` imágenes, `7` fuentes, `10` fetch, `6` xhr, `2` documentos, `1` otro).
- El `<iframe>` de YouTube en el hero genera ~19 peticiones adicionales y provoca:
  - 1 petición abortada (`net::ERR_ABORTED` en `yt3.ggpht.com`).
  - Warning de consola `postMessage` por desajuste de origen.
- Advertencias de carga lenta de fuentes (`themify.woff` y `Roboto`) y carga de `jquery-migrate.min.js` junto con `jquery-3.6.0.min.js`.

---

## 3. SEO, Metadatos y Seguridad HTTP
- **Correcto:** `<html lang="es">`, `<title>` descriptivo, `meta description`, `canonical`, `robots` (`index, follow`) y jerarquía limpia (`1` `<h1>` + `<h2>`/`<h3>` por sección).
- **Errores detectados:**
  - `og:site_name` mal configurado (`CTM` en lugar de `Prana Pilates`).
  - Ausencia de datos estructurados `JSON-LD` (`LocalBusiness` / `ExerciseGym`).
  - Ausencia de cabeceras de seguridad HTTP (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

---

## 4. UX y Accesibilidad
- **Above the fold:** Barra superior tipo marquesina + header con navegación directa (`Inicio`, `Conócenos`, `Horarios`, `Tarifas`, `Servicios`, `Contacto`) + botón flotante de WhatsApp.
- El modal de cookies de Complianz tapa parte del subtítulo del hero en pantallas `1280×720`.
- **Accesibilidad:** 6 de 22 imágenes (`<img>`) sin atributo `alt` descriptivo.

---

## 5. Recomendaciones Clave para LUNARIA
1. **Stack ligero:** Evitar la sobrecarga de Elementor + múltiples suites de widgets (`120` peticiones). Un frontend moderno (ej. Next.js / Astro) o un WordPress limpio sin exceso de plugins cargará mucho más rápido.
2. **Hero sin `iframe` de YouTube:** Si se usa vídeo de fondo, servir un `.mp4`/`.webm` optimizado y comprimido localmente (o imagen de alta calidad con `poster`) para evitar 19+ peticiones externas, warnings de `postMessage` y trackers de terceros.
3. **SEO Local desde el día 1:** Incluir esquema `JSON-LD` (`ExerciseGym` / `HealthAndBeautyBusiness`), verificar todos los tags Open Graph (`og:site_name: "LUNARIA"`) y añadir `alt` a todas las imágenes de contenido.
4. **Banner de cookies discreto:** Si aplica normativa GDPR, usar una barra inferior compacta que no cubra el mensaje principal del hero.
5. **Cabeceras de seguridad:** Configurar `HSTS`, `X-Content-Type-Options`, `Referrer-Policy` y `CSP` en el servidor/hosting.
