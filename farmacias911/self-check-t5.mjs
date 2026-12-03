import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.html"), "utf8");
const fails = [];
const must = (c, m) => { if (!c) fails.push(m); };

must(html.includes('id="inicio"'), "missing hero section");
must(html.includes("hero-launch") && html.includes("hero-display"), "missing launch hero");
must(html.includes("info@manticore-labs.com"), "missing email");
must(!html.includes('aside class="preview"'), "preview panel should be removed");
must(!html.includes("hero-actions rise"), "hero CTA buttons should stay removed");
must(html.includes("trust-strip") && html.includes("trust-logos"), "missing client trust strip under hero");
must(html.includes('id="quienes-somos"'), "missing quienes somos section");
must(html.includes('id="forma-de-trabajar"'), "missing forma de trabajar section");
must(html.includes('id="soluciones"'), "missing soluciones section");
must(html.includes('data-nav="quienes-somos"') && html.includes('data-nav="soluciones"'), "missing header nav indices");
must(html.includes("presence-wrap") && html.includes("stroke-dasharray"), "missing SVG donut");
must(html.includes("Diners Club") && html.includes("LATAM Airlines"), "missing clients");
must(html.includes("assets/clients/logo-diners-club.png") && html.includes("assets/clients/logo-latam-airlines.png"), "missing client logo images");
must(html.includes("trust-marquee") && html.includes("trustScroll"), "missing logo marquee motion");
must(html.includes('alt="Diners Club"') && html.includes('alt="ObvioHealth"'), "missing brand alt typography labels");
must(html.includes('data-tab="integracion"'), "missing 4th category tab");
must(html.includes('data-dialog="mm360"'), "missing sample logistics case");
must(html.includes("tech-box"), "missing technical detail");
must(html.includes("story-timeline") && html.includes("01 · Dolor"), "missing storytelling timeline in cases");
must(html.includes("Leer historia") || html.includes("story-step"), "missing story CTAs");
must(html.includes("cardIcons") && html.includes("card-icon"), "missing solution card icons");
must(html.includes("data-preview") && html.includes("card-preview"), "missing card hover preview");
must(html.includes("storyBeat") || html.includes("is-live"), "missing modal timeline animation");
must((html.match(/El cliente /g) || []).length >= 8, "stories must name el cliente in dolor");
must(html.includes("caseScene") || html.includes("Bodega"), "missing case-specific story visuals");
must(html.includes("min(960px") || html.includes("960px"), "dialog should be enlarged");
must(!html.includes('class="dock"') && !html.includes("Descargar PDF"), "dock CTA block should be removed");
must(!/Agendar 2\.\s*ª reunión/.test(html), "old agenda CTA still present");
must(html.includes("empresa ecuatoriana") && html.includes("desarrollo de software a la medida"), "missing company intro in quiénes somos");
must(html.includes("page-shell") && html.includes("site-head"), "missing scroll page shell");

if (fails.length) {
  console.error("FAIL\n" + fails.map((f) => " - " + f).join("\n"));
  process.exit(1);
}
console.log("OK scroll landing invariants");
