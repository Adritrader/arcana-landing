import { site } from "@/config/site";
import { CONSENT_COOKIE, CONSENT_VERSION } from "@/lib/consent";

/**
 * Google Tag Manager con Consent Mode v2, para el `<head>` del layout. Igual que en la app:
 *
 * 1. GTM **solo se carga con permiso de analítica**. Sin él no se pide nada a Google.
 * 2. `window.__mistiqueGtmStart(marketing)` fija el modo de consentimiento (publicidad solo si se aceptó),
 *    deja `site: 'landing'` en el `dataLayer` antes de `gtag('js')` (para que GTM sepa desde el primer
 *    momento en qué web está; la app pone `site: 'app'`) y carga `gtm.js`.
 * 3. Si la cookie `mistique_consent` ya da permiso, se llama aquí mismo, antes de pintar la página.
 *    Si no, la llama el banner (`lib/consent.ts`) cuando se acepta.
 *
 * El script de GTM se inserta desde aquí y no con un `<script async>` aparte, porque React lo subiría al
 * principio del `<head>` y podría ejecutarse antes de fijar el consentimiento. Sin `<noscript>`: sin
 * JavaScript no hay forma de saber si hay permiso.
 *
 * Solo en producción: en `next dev` no se mide nada.
 */
const bootstrap = (id: string) => `(function(w,d){
w.__mistiqueGtmStart=function(m){if(w.__mistiqueGtm)return;w.__mistiqueGtm=true;
var dl=w.dataLayer=w.dataLayer||[],ads=m?'granted':'denied';w.gtag=function(){dl.push(arguments)};
w.gtag('consent','default',{analytics_storage:'granted',ad_storage:ads,ad_user_data:ads,ad_personalization:ads,functionality_storage:'granted',personalization_storage:'granted',security_storage:'granted'});
dl.push({site:'landing'});w.gtag('js',new Date());
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+${JSON.stringify(encodeURIComponent(id))};d.head.appendChild(s)};
try{var c=d.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);if(c){c=JSON.parse(decodeURIComponent(c[1]));if(c.v===${CONSENT_VERSION}&&c.a)w.__mistiqueGtmStart(!!c.m)}}catch(e){}
})(window,document);`;

export function GoogleTagManager() {
  if (!site.gtmId || process.env.NODE_ENV !== "production") return null;
  return <script dangerouslySetInnerHTML={{ __html: bootstrap(site.gtmId) }} />;
}
