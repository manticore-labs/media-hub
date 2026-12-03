import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.join(dir, "index.html");
const html = fs.readFileSync(indexPath, "utf8");
const i = html.indexOf('<div class="stage">');
if (i < 0) throw new Error("no stage");
let head = html.slice(0, i);

const extra = fs.readFileSync(path.join(dir, "_extra.css"), "utf8");
const marker = "/* T5 + about";
const m = head.indexOf(marker);
if (m >= 0) {
  const close = head.indexOf("</style>", m);
  head = head.slice(0, m) + extra.trim() + "\n\n  " + head.slice(close);
} else {
  head = head.replace("</style>", `\n${extra}\n  </style>`);
}
head = head.replace(/<title>[^<]*<\/title>/, "<title>Manticore Labs · Desarrollo a la medida</title>");
if (!head.includes("Space+Grotesk")) {
  head = head.replace(
    'family=Source+Sans+3:wght@400;600;700&display=swap"',
    'family=Source+Sans+3:wght@400;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"'
  );
}

const body = fs.readFileSync(path.join(dir, "_body3.html"), "utf8");
fs.writeFileSync(indexPath, head + body);
console.log("OK rebuilt index.html");
