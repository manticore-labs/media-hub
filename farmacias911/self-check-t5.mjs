import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.html"), "utf8");
const fails = [];
const must = (c, m) => { if (!c) fails.push(m); };

// Landing general: nunca nombrar clientes de los casos.
must(!/farmacias\s*911|boticas/i.test(html), "no debe nombrar Farmacias 911 ni Boticas Unidas");
must(!/[—–…]/.test(html), "sin guiones largos ni puntos suspensivos tipográficos");
must(!/Descargar PDF|brochure\.pdf/.test(html), "la landing no enlaza el PDF");

// Diseño: estructura de DESIGN 1.md con los colores de Manticore (navy y dorado)
must(html.includes("#101d3a") && html.includes("#e5a800"), "faltan el navy y el dorado de la marca");
must(!/#2f39ba|#ff5ec4|#060419/i.test(html), "no usar los colores indigo/magenta de DESIGN 1.md");
must(html.includes("clash-grotesk") && html.includes("satoshi"), "faltan tipografías Clash Grotesk y Satoshi");
must(!html.includes("theme-toggle") && !html.includes('data-theme="light"'), "el diseño no tiene modo claro");

// Secciones
for (const id of ["inicio", "quienes-somos", "como-trabajamos", "soluciones"]) must(html.includes(`id="${id}"`), `falta la sección #${id}`);
must(html.includes('data-nav="quienes-somos"') && html.includes('data-nav="soluciones"'), "faltan enlaces del nav");
must(html.includes("empresa ecuatoriana"), "falta presentación de la empresa");
must(html.includes("info@manticore-labs.com") && html.includes("leadconnectorhq.com/widget/bookings"), "faltan correo o agenda");

// Logos de clientes
const logos = html.match(/assets\/clients\/logo-[a-z-]+\.png/g) || [];
must(new Set(logos).size >= 13, "faltan logos de clientes en el carrusel");
must(html.includes('alt="Diners Club"') && html.includes('alt="LATAM Airlines"'), "faltan textos alternativos de logos");

// Soluciones: 4 áreas, 2 casos por área, íconos SVG del sprite
for (const a of ["logistica", "conciliacion", "documental", "integracion"]) {
  must((html.match(new RegExp(`area: "${a}"`, "g")) || []).length === 2, `el área ${a} debe tener exactamente 2 casos`);
}
must((html.match(/<symbol id="i-/g) || []).length >= 40, "falta el sprite de íconos");
must(html.includes('role="tablist"') && html.includes('aria-modal="true"'), "faltan tabs o diálogo accesibles");
must(!/REGA/.test(html), "no atribuirse REGA");

if (fails.length) {
  console.error("FAIL\n" + fails.map((f) => " - " + f).join("\n"));
  process.exit(1);
}
console.log("OK landing general");
