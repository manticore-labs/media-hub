import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(dir, "brochure-print.html"), "utf8");
const fails = [];
const must = (c, m) => { if (!c) fails.push(m); };

const LANDING = "https://manticore-labs.github.io/media-hub/landing/";
must(html.includes(LANDING), "el PDF debe enlazar la landing");
must(html.includes('name="viewport"'), "falta viewport para leerlo en el móvil");
must(/@media\s*\(\s*max-width:\s*720px\s*\)/.test(html), "falta el ajuste de pantalla estrecha");
must((html.match(/class="page"/g) || []).length === 2, "deben ser dos páginas: empresa y cliente");

must(html.includes('id="empresa"'), "falta la página general de la empresa");
for (const bit of [
  "Software a la medida que llega a producción",
  "empresa ecuatoriana",
  "8 años",
  "100%",
  "Cómo trabajamos",
  "Software a la medida",
  "Integración de sistemas",
  "Automatización",
]) must(html.includes(bit), `la página de la empresa no trae: ${bit}`);

must(html.includes('id="farmacias"'), "falta la página de Farmacias 911");
must(html.includes("Farmacias 911") && html.includes("Boticas Unidas"), "la segunda página debe nombrar a Farmacias 911 y Boticas Unidas");
for (const front of ["Abastecimiento", "Conciliación", "Gestión documental"]) {
  must(html.includes(front), `falta el frente de la farmacia: ${front}`);
}
must(!html.includes("Programar la planta"), "el caso de planta no es el de la farmacia");

must(!/REGA|Bagó|Bago|Plasticaucho|−60%|-60%|98%|ROI/.test(html), "hay una cifra o un nombre que no está en la landing ni en las fichas");
must(!/18-32-16|02-Documentos-Oficiales/.test(html), "no citar notas fuera del repo");
must(!html.includes("farmacias911/"), "el enlace viejo de la carpeta ya no es la landing");

const pdf = readFileSync(join(dir, "brochure.pdf"));
const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) || []).length;
must(pages === 2, `el PDF debe tener 2 páginas, tiene ${pages}`);

if (fails.length) {
  console.error("FAIL\n" + fails.map((f) => " - " + f).join("\n"));
  process.exit(1);
}
console.log("OK brochure T6");
