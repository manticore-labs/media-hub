# DESIGN.md — media-hub / Farmacias 911

Fuente de marca: `C:\Manticore\UI UX\awesome-claude-skills\theme-factory\themes\manticore-labs.md`  
Complemento UX: `ui-ux-pro-max` (patrón Hero + Features + CTA; tipografía Plus Jakarta Sans).  
Anti-slop / polish: skill **impeccable** (pbakaus) — `critique` / `polish` / `detect` antes de ship.

## Visual world
Editorial flyer corporativo dark: navy profundo + oro. Confianza B2B, no “AI brochure” genérico.

## Tokens
| Token | Value |
|---|---|
| Navy Deep | `#0b1220` |
| Navy Panel | `#101a2c` |
| Gold Accent | `#e8b923` |
| White | `#ffffff` |
| Soft Mist | `#c5cddb` |
| Grid Line | `rgba(255,255,255,0.06)` |
| Hairline | `rgba(232,185,35,0.35)` |

## Typography
- Headers: Space Grotesk Bold (o Plus Jakarta Sans 800 si no se carga Space Grotesk)
- Body: IBM Plex Sans / Source Sans 3

## Layout pattern (web)
1. Hero (headline + lead + CTA agendar)
2. Confianza corta (métricas / 100% prod)
3. Soluciones (cards → dialog detalle)
4. Frentes reunión (existente)
5. Cómo trabajamos + CTA
6. Footer + descarga PDF

## Anti-patterns (obligatorio evitar)
- Glass / blur / sombra multicapa como look principal
- Gradientes glow cyan/púrpura
- Chips redondeados en racimo
- Emojis como iconografía
- Stack Inter + purple-on-dark
- Override: el search genérico de ui-ux-pro-max sugirió glass + light blue/orange — **no aplicar**; manticore-labs gana

## Infographics
Estilo alineado a láminas Gemini ya generadas (navy/oro, retícula, tipografía display). Web debe matchear esa paleta, no pelear con cyan dominante.

## QA gate
- `npx impeccable detect farmacias911/`
- Checklist ui-ux-pro-max: contraste 4.5:1, focus visible, reduced-motion, 375/768/1024, SVG no emoji, hover 150–300ms
