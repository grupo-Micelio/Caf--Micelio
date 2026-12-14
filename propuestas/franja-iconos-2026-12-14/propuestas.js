// Propuestas A/B/C de la franja de confianza (sin publicar). Se inyectan en la portada real para probar.
// A usa pathLength="1" en los trazos del SVG (al publicar: agregarlo en el HTML de custom-code-97334).
const S='html body .mc-home-trust ';
const common=`${S}.mc-sa100__sello--2026{display:none!important}
${S}.mc-sa100__sello--2025{width:58px!important;height:58px!important}
${S}.mc-home-trust-item,${S}.mc-home-trust-icon,${S}.mc-home-trust-icon svg,${S}.mc-sa100__sello{transition:all .25s ease}
@media (prefers-reduced-motion:reduce){${S}*{animation:none!important;transition:none!important}}`;
const hov=(sel)=>`${S}.mc-home-trust-item:hover ${sel},${S}.mc-home-trust-item:focus-within ${sel},${S}.mc-home-trust-item.mc-hov ${sel}`;
const A=common+`
${S}.mc-home-trust-icon{width:48px!important;height:48px!important;background:transparent!important;border:1.5px solid rgba(211,218,207,.45)!important;color:#EEF0EC!important}
${S}.mc-home-trust-icon svg{width:22px!important;height:22px!important;stroke-width:1.6}
${S}.mc-home-trust-icon svg *{stroke-dasharray:1;stroke-dashoffset:0}
${hov('.mc-home-trust-icon')}{background:#A84A35!important;border-color:#A84A35!important;color:#fff!important}
${hov('.mc-home-trust-icon svg *')}{animation:mcTrazo .9s ease both}
@keyframes mcTrazo{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`;
const B=common+`
${S}.mc-home-trust-icon{width:48px!important;height:48px!important;background:rgba(238,240,236,.08)!important;color:#D3DACF!important}
${S}.mc-home-trust-icon svg{width:22px!important;height:22px!important}
${hov('.mc-home-trust-icon')}{background:#A84A35!important;color:#fff!important;box-shadow:0 0 0 6px rgba(168,74,53,.18)}
${S}.mc-home-trust-item:nth-child(1):hover svg{animation:mcRuta .9s ease}
${S}.mc-home-trust-item:nth-child(2):hover svg{animation:mcSalto .7s ease}
${S}.mc-home-trust-item:nth-child(3):hover svg{animation:mcGiro .8s ease}
${hov('.mc-sa100__sello')}{transform:rotate(-8deg) scale(1.08)}
@keyframes mcRuta{0%,100%{transform:none}40%{transform:translateX(5px)}70%{transform:translateX(-2px)}}
@keyframes mcSalto{0%,100%{transform:none}35%{transform:translateY(-6px)}60%{transform:translateY(1px)}}
@keyframes mcGiro{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}`;
const C=common+`
${S}.mc-home-trust-grid{gap:16px!important}
${S}.mc-home-trust-item{background:rgba(238,240,236,.05);border:1px solid rgba(211,218,207,.18);border-radius:16px;padding:14px 18px!important}
${S}.mc-home-trust-icon{width:44px!important;height:44px!important;background:#A84A35!important;color:#fff!important}
${S}.mc-home-trust-icon svg{width:20px!important;height:20px!important}
${hov('')}{transform:translateY(-3px);border-color:rgba(211,218,207,.45);background:rgba(238,240,236,.09);box-shadow:0 12px 24px -16px rgba(0,0,0,.6)}
${hov('.mc-home-trust-icon')}{transform:scale(1.08)}
@media (max-width:767.98px){${S}.mc-home-trust-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}${S}.mc-home-trust-item{flex-direction:column;align-items:flex-start!important;gap:10px;padding:14px!important}${S}.mc-home-trust-link{flex-direction:column;align-items:flex-start!important;gap:10px}}`;
