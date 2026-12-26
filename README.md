# Agendify Labs

Landing page de Agendify Labs. Next.js (App Router), TypeScript y Tailwind CSS. La página es estática y no usa base de datos. Lo único que corre en el servidor son `/api/idea` y `/api/plan`, que consultan a la IA del armador.

## Variables

| Variable | Obligatoria | Qué es | Ejemplo |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP` | Sí | Número en formato internacional: 54, 9, 11 y los 8 dígitos | `5491100000000` |
| `NEXT_PUBLIC_SITE_URL` | Al conectar el dominio | Dominio final, con `https://`. Se usa en Open Graph, sitemap y robots | `https://example.com` |
| `GROQ_API_KEY` | No | Clave de Groq para "Armarla con IA". Es secreta | `gsk_...` |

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
- **Armador de apps:** opciones, colores y mensaje en `builder`, dentro de `src/content/site.ts`. El dibujo está en `src/components/app-builder.tsx`.

## IA del armador

- **Armarla con IA:** el visitante cuenta su idea y la IA completa el armador: nombre, tipo, funciones, color y textos.
- **¿Por dónde empezar?:** separa qué va en la primera versión, qué puede esperar y qué conviene definir.

1. Creá una cuenta en [console.groq.com](https://console.groq.com/keys) y generá una clave. Es Groq, no Grok: son empresas distintas.
2. Cargala como `GROQ_API_KEY` en `.env.local` y en Vercel. **Nunca** le pongas el prefijo `NEXT_PUBLIC_`, porque quedaría visible para cualquiera.
3. Volvé a desplegar.

- El plan gratuito permite 10 pedidos por minuto y 100 por día (diciembre de 2026). Mirá los tuyos en [Limits](https://console.groq.com/settings/limits). Si se agota, el visitante ve un aviso y sigue con las opciones manuales.
- Cada visitante puede pedir hasta 5 armados y 5 planes cada 10 minutos. Es un freno básico; si hubiera abuso, sumá una regla de rate limit para `/api/` en el firewall de Vercel.
- El modelo se elige en `src/lib/groq.ts`. Las instrucciones están en `src/lib/idea.ts` y `src/lib/plan.ts`.
- Cada uso se registra en Analytics como `ai_build` o `ai_plan`, sin el texto de la idea.

## Desplegar en Vercel

1. Subí el repositorio a GitHub.
2. En Vercel, entrá a **Add New > Project** e importá el repositorio. Detecta Next.js solo.
3. En **Environment Variables**, cargá `NEXT_PUBLIC_WHATSAPP` para Production y Preview.
4. Tocá **Deploy**.
5. En la pestaña **Analytics** del proyecto, activá Web Analytics y volvé a desplegar.

Los clicks hacia WhatsApp se registran como el evento `whatsapp_click`, con `origin` igual a `contacto`, `armador` o `plan`. Los eventos personalizados requieren un plan pago de Vercel; con el plan gratuito se ven solo las visitas. Conviene confirmarlo en los [precios de Web Analytics](https://vercel.com/docs/analytics/limits-and-pricing).

## Conectar el dominio

1. En el proyecto de Vercel, entrá a **Settings > Domains** y agregá el dominio, con y sin `www`.
2. Copiá los registros DNS que muestra Vercel en el panel donde compraste el dominio.
3. Esperá a que Vercel lo marque como válido. El certificado HTTPS se genera solo.
4. Cargá `NEXT_PUBLIC_SITE_URL` con el dominio y volvé a desplegar.
5. Abrí el sitio en un celular, tocá "Escribir por WhatsApp" y comprobá que se abra tu chat.
