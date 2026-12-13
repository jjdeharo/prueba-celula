// Pruebas de la página: carga, imágenes, visor y accesibilidad, en Chromium y Firefox.
import { chromium, firefox } from "playwright";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const url = pathToFileURL(join(raiz, "index.html")).href;
const axe = createRequire(import.meta.url).resolve("axe-core");
let fallos = 0;
const mal = (q) => { fallos++; console.error("  ✗ " + q); };

// Todas las imágenes de la lista existen, grande y miniatura.
const html = readFileSync(join(raiz, "index.html"), "utf8");
for (const [, nombre] of html.matchAll(/img: "([^"]+)"/g))
  for (const f of [`img/${nombre}.jpg`, `img/min-${nombre}.jpg`])
    if (!existsSync(join(raiz, f))) mal(`falta ${f}`);

for (const [nombre, motor] of [["chromium", chromium], ["firefox", firefox]]) {
  console.log(nombre);
  const navegador = await motor.launch();
  for (const tema of ["light", "dark"]) {
    const page = await navegador.newPage({ colorScheme: tema });
    const errores = [];
    page.on("pageerror", (e) => errores.push(e.message));
    page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await page.goto(url);
    errores.forEach((e) => mal(`${tema}: error de JavaScript: ${e}`));

    const filas = await page.locator(".fila").count();
    const puntos = await page.locator(".punto").count();
    if (filas < 1 || filas !== puntos) mal(`${tema}: ${filas} filas y ${puntos} puntos`);
    const porques = await page.locator(".fila .porque").evaluateAll((els) => els.filter((e) => e.textContent.trim()).length);
    if (porques !== filas) mal(`${tema}: ${porques} descripciones «Por qué» y ${filas} filas`);
    const total = Number(await page.locator(".cifra b").first().textContent());
    if (total !== filas) mal(`${tema}: la cifra dice ${total} y hay ${filas} filas`);

    // El enlace a Cronografía lleva todas las pruebas, con su imagen en la web publicada.
    await page.waitForSelector("#cronografia:not([hidden])", { timeout: 5000 }).catch(() => {});
    const linea = await page.evaluate(async () => {
      const a = document.getElementById("cronografia");
      if (a.hidden || !a.href.startsWith("https://cronografia.github.io/ver/#d=")) return null;
      const b = a.href.split("#d=")[1].replace(/-/g, "+").replace(/_/g, "/");
      const bytes = Uint8Array.from(atob(b + "===".slice((b.length + 3) % 4)), (c) => c.charCodeAt(0));
      const flujo = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return JSON.parse(await new Response(flujo).text());
    });
    if (!linea) mal(`${tema}: falta el enlace a Cronografía`);
    else {
      if (linea.hechos.length !== filas) mal(`${tema}: Cronografía lleva ${linea.hechos.length} hechos y hay ${filas} filas`);
      if (!linea.hechos.every((h) => h.imagen.src.startsWith("https://jjdeharo.github.io/prueba-celula/img/"))) mal(`${tema}: alguna imagen de Cronografía no apunta a la web`);
    }

    // El visor se abre, pasa a la siguiente y se cierra con Escape.
    await page.locator(".miniatura").first().click();
    await page.waitForTimeout(500);
    if (!(await page.locator("#visor.visible").count())) mal(`${tema}: el visor no se abre`);
    const pie1 = await page.locator("#visor .pie").textContent();
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(600);
    const pie2 = await page.locator("#visor .pie").textContent();
    if (pie1 === pie2) mal(`${tema}: la flecha no pasa al dibujo siguiente`);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
    if (await page.locator("#visor.abierto").count()) mal(`${tema}: Escape no cierra el visor`);

    // Accesibilidad (WCAG 2.1 AA) con axe.
    await page.addScriptTag({ path: axe });
    const r = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }));
    r.violations.forEach((v) => mal(`${tema}: accesibilidad, ${v.id} (${v.nodes.length}): ${v.help}`));
    console.log(`  ${tema}: ${filas} filas, ${r.violations.length} problemas de accesibilidad`);
    await page.close();
  }
  await navegador.close();
}
if (fallos) { console.error(`${fallos} fallo(s)`); process.exit(1); }
console.log("Todo bien");
