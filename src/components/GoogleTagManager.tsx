import { site } from "@/config/site";

/**
 * Google Tag Manager con Consent Mode v2, para el `<head>` del layout.
 *
 * 1. Todo empieza en "denied" (nada de cookies de analítica ni publicidad).
 * 2. Si ya hay elección guardada en la cookie `mistique_consent`, se aplica antes de cargar GTM.
 * 3. Después, el fragmento de instalación de GTM que da Google (`gtag('js')` + `gtm.js`). El
 *    script de GTM se inserta desde aquí y no con un `<script async>` aparte, porque React lo
 *    subiría al principio del `<head>` y podría ejecutarse antes de fijar el consentimiento.
 * El banner (`CookieBanner`) actualiza el consentimiento cuando el usuario elige.
 *
 * Solo en producción: en `next dev` no se mide nada.
 */
const bootstrap = (id: string) => `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
(function(){gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{var m=document.cookie.match(/(?:^|; )mistique_consent=([^;]*)/);if(m){var c=JSON.parse(decodeURIComponent(m[1])),g=function(b){return b?'granted':'denied'};if(c.v===1)gtag('consent','update',{analytics_storage:g(c.a),ad_storage:g(c.m),ad_user_data:g(c.m),ad_personalization:g(c.m)});}}catch(e){}
gtag('js',new Date());
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+${JSON.stringify(id)};document.head.appendChild(s);})();`;

export function GoogleTagManager() {
  if (!site.gtmId || process.env.NODE_ENV !== "production") return null;
  return <script dangerouslySetInnerHTML={{ __html: bootstrap(site.gtmId) }} />;
}
