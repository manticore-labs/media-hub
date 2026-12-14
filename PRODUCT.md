# PRODUCT.md — media-hub / Farmacias 911

## Product
Landing + PDF pack comercial de **Manticore Labs** para un cliente concreto. No es un catálogo público de clientes: deep links por carpeta bajo GitHub Pages.

## Current surface
`landing/` — landing pública general de Manticore Labs (publicada en `/media-hub/landing/`). No nombra clientes en los casos.

`farmacias911/` — follow-up post-reunión 26 nov con **Farmacias 911** y **Boticas Unidas**. Su `index.html` solo redirige a `landing/`. El brochure y el borrador de envío quedan en la raíz de esa carpeta; las fichas internas, en `farmacias911/notas/`.

`grupovargu/` — demo de seguimiento de encargos de Grupo VarGu. Ruta: `/grupovargu/`.

## Audience
Gerencia / operación / TI de Farmacias 911 y Boticas Unidas. Decisores que reenvían material por correo y WhatsApp.

## Mode
**Persuade** — confianza + propuesta de frentes + CTA a 2.ª reunión / diagnóstico.

## Out of scope (this pack)
Industrias Europeas / manufactura plásticos (inyección, extrusión, termoformado, peletizado). Otro cliente, otra carpeta.

## Jobs to be done
1. Transmitir quién es Manticore (8 años, mix mercado, clientes, 100% en producción).
2. Mostrar soluciones relevantes a su operación (reposición red, inventario/FEFO, bots sin API, permisos dual-empresa).
3. Dejar claro cómo trabajamos (alcance → prototipo → entrega).
4. Entregar un PDF único + link web + mensaje correo/WhatsApp listos para OK interno y envío.

## Constraints
- Brand: navy + oro Manticore (`theme-factory/themes/manticore-labs.md`). No purple-glow, no Inter-default, no emoji-as-icon.
- PDF = resumen; web = detalle interactivo.
- Sin datos confidenciales en Pages.
- Feedback interno (Adrian/Cristian) antes de enviar al cliente.

## Stack
HTML/CSS/JS estático en GitHub Pages. Sin build step.
