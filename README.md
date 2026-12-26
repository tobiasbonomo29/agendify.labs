# Agendify Labs

Landing page de Agendify Labs. Next.js (App Router), TypeScript y Tailwind CSS. La página es estática y no usa base de datos. En el servidor corren solo `/api/contacto`, que guarda los contactos en una planilla de Google, y `/demo/...`, que arma la demo a partir del link.

## Variables

| Variable | Obligatoria | Qué es | Ejemplo |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP` | Sí | Número en formato internacional: 54, 9, 11 y los 8 dígitos | `5491100000000` |
| `NEXT_PUBLIC_SITE_URL` | Al conectar el dominio | Dominio final, con `https://`. Se usa en Open Graph, sitemap y robots | `https://example.com` |
| `LEADS_WEBHOOK_URL` | Para guardar contactos | URL de la planilla, ver "Contactos". Es secreta | `https://script.google.com/macros/s/.../exec` |
| `LEADS_SECRET` | Para guardar contactos | Clave larga que comparten la web y la planilla. Es secreta | |

- Si falta el número o no es válido, el build **falla en Vercel** para no publicar un botón roto. En tu computadora solo muestra un aviso.
- Si falta `NEXT_PUBLIC_SITE_URL`, se usa el dominio de producción que asigna Vercel.
- Los valores quedan fijos en el build: después de cambiarlos hay que volver a desplegar.

## Usarla en tu computadora

```bash
npm install
cp .env.example .env.local   # y completá los valores
npm run dev                  # http://localhost:3000
```

Antes de publicar: `npm run lint` y `npm run build`.

## Dónde se cambia cada cosa

- **Textos:** `src/content/site.ts`, incluidos el mensaje de WhatsApp y los textos de SEO.
- **Colores:** `src/app/globals.css`. La imagen para redes (`src/app/opengraph-image.tsx`) y el logo (`src/components/logo.tsx`) tienen los suyos escritos aparte.
- **Logo:** el trazado está en `src/components/logo.tsx`. Si cambia, hay que actualizar también `icon.svg`, `favicon.ico` y `apple-icon.png` en `src/app`.
- **Trabajos y presentación:** `works` y `about`, dentro de `src/content/site.ts`. Las imágenes están en `src/assets/apps`.
- **Armador de apps:** opciones, colores y mensaje en `builder`, dentro de `src/content/site.ts`. El dibujo está en `src/components/app-builder.tsx`, el formulario en `lead-panel.tsx` y la demo en `demo-app.tsx`.

## Contactos

El visitante arma su app, deja sus datos y recibe el link a una demo. Cada contacto queda como una fila en tu planilla y te llega un mail. La demo no se guarda en ningún lado: la app completa viaja en el link.

1. Creá una planilla nueva en [sheets.new](https://sheets.new).
2. Entrá a **Extensiones > Apps Script**, borrá lo que haya y pegá el contenido de `docs/planilla.gs`.
3. Guardá, elegí la función `probar` y tocá **Ejecutar**. Aceptá los permisos: tiene que aparecer una fila de prueba en la planilla.
4. La clave se genera sola. La encontrás en **Configuración del proyecto > Propiedades de la secuencia de comandos**, como `CLAVE`.
5. Tocá **Implementar > Nueva implementación > Aplicación web**. En **Ejecutar como**, elegí tu cuenta. En **Quién tiene acceso**, elegí **Cualquier persona**: la clave es lo que protege la planilla.
6. Copiá la URL que termina en `/exec` en `LEADS_WEBHOOK_URL` y la clave en `LEADS_SECRET`, en `.env.local` y en Vercel. Volvé a desplegar.

- Los avisos llegan al mail que figura en `AVISOS`, al principio del script. El mail que se ve en la web está en `contact.email`, dentro de `src/content/site.ts`.
- Si cambiás el código de Apps Script, publicá una versión nueva desde **Implementar > Gestionar implementaciones**.
- Si la planilla no responde, la persona recibe igual su demo y se le pide que escriba por WhatsApp. En los registros de Vercel aparece "Contacto sin guardar" o "No se pudo guardar".
- Cada visitante puede enviar hasta 5 formularios cada 10 minutos. Es un freno básico; si hubiera abuso, sumá una regla de rate limit para `/api/contacto` en el firewall de Vercel.
- El aviso de privacidad está en `privacy`, dentro de `src/content/site.ts`.

## Desplegar en Vercel

1. Subí el repositorio a GitHub.
2. En Vercel, entrá a **Add New > Project** e importá el repositorio. Detecta Next.js solo.
3. En **Environment Variables**, cargá `NEXT_PUBLIC_WHATSAPP` para Production y Preview.
4. Tocá **Deploy**.
5. En la pestaña **Analytics** del proyecto, activá Web Analytics y volvé a desplegar.

Los clicks hacia WhatsApp se registran como el evento `whatsapp_click`, con `origin` igual a `contacto` o `demo`. Cada formulario se registra como `lead` y cada demo compartida, como `demo_share`. Los eventos personalizados requieren un plan pago de Vercel; con el plan gratuito se ven solo las visitas. Conviene confirmarlo en los [precios de Web Analytics](https://vercel.com/docs/analytics/limits-and-pricing).

## Conectar el dominio

1. En el proyecto de Vercel, entrá a **Settings > Domains** y agregá el dominio, con y sin `www`.
2. Copiá los registros DNS que muestra Vercel en el panel donde compraste el dominio.
3. Esperá a que Vercel lo marque como válido. El certificado HTTPS se genera solo.
4. Cargá `NEXT_PUBLIC_SITE_URL` con el dominio y volvé a desplegar.
5. Abrí el sitio en un celular, tocá "Escribir por WhatsApp" y comprobá que se abra tu chat.
