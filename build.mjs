#!/usr/bin/env node
/**
 * Assemble src/jellyflix.css et ses @import locaux en un seul fichier :
 *   dist/jellyflix.css      lisible
 *   dist/jellyflix.min.css  minifié (celui qu'on importe dans Jellyfin)
 *
 *   node build.mjs           construit dist/
 *   node build.mjs --watch   reconstruit à chaque modification de src/
 *   node build.mjs --check   échoue si dist/ n'est pas à jour (CI)
 *
 * Aucune dépendance : Node.js 18+ suffit.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, watch } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, "src");
const ENTRY = join(SRC, "jellyflix.css");
const DIST = join(ROOT, "dist");
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

const BANNER =
  `/*! Jellyflix v${pkg.version} | ${pkg.license} | ${pkg.homepage}\n` +
  `    Fichier généré par build.mjs : modifiez src/, pas ce fichier. */\n`;

// @import "x.css";  @import url("x.css");  @import url(x.css) screen;
const IMPORT_RE = /@import\s+(?:url\(\s*)?(["']?)([^"')\s]+)\1\s*\)?\s*([^;]*);/g;
const COMMENT_RE = /\/\*[\s\S]*?\*\//g;
const isRemote = (url) => /^(https?:)?\/\//i.test(url);
const rel = (file) => relative(ROOT, file).replaceAll("\\", "/");

/** Lit un fichier CSS et remplace récursivement ses @import locaux par leur contenu. */
function inline(file, seen, remoteImports) {
  if (seen.has(file)) throw new Error(`${rel(file)} est importé deux fois`);
  seen.add(file);
  if (!existsSync(file)) throw new Error(`fichier introuvable : ${rel(file)}`);

  const css = readFileSync(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const comments = [...css.matchAll(COMMENT_RE)].map((m) => [m.index, m.index + m[0].length]);
  const inComment = (i) => comments.some(([start, end]) => i >= start && i < end);

  let out = "";
  let last = 0;
  for (const match of css.matchAll(IMPORT_RE)) {
    if (inComment(match.index)) continue;
    const [statement, , url, condition] = match;
    out += css.slice(last, match.index);
    last = match.index + statement.length;

    if (isRemote(url)) {
      // Les @import distants doivent précéder toute règle : on les remonte en tête.
      if (!remoteImports.includes(statement)) remoteImports.push(statement);
      continue;
    }
    if (condition.trim()) {
      throw new Error(`${rel(file)} : condition non prise en charge sur @import "${url}"`);
    }
    const target = resolve(dirname(file), url);
    out += `/* ${rel(target)} */\n` + inline(target, seen, remoteImports).trim() + "\n";
  }
  return out + css.slice(last);
}

function bundle() {
  const remoteImports = [];
  const body = inline(ENTRY, new Set(), remoteImports);
  const css = BANNER + "\n" + remoteImports.join("\n") + "\n\n" + body.trim() + "\n";
  return css.replace(/\n{3,}/g, "\n\n");
}

/**
 * Minification prudente : retire commentaires et espaces superflus, sans
 * toucher aux chaînes ni aux espaces significatifs (calc, sélecteurs
 * descendants, `and (` des media queries). Les commentaires /*! sont gardés.
 */
function minify(css) {
  const parts = [];
  let code = "";
  const flush = () => {
    if (code) parts.push({ code });
    code = "";
  };

  for (let i = 0; i < css.length; ) {
    const ch = css[i];
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      const stop = end === -1 ? css.length : end + 2;
      if (css[i + 2] === "!") {
        flush();
        parts.push({ raw: css.slice(i, stop) + "\n" });
      } else {
        code += " ";
      }
      i = stop;
    } else if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== ch) j += css[j] === "\\" ? 2 : 1;
      flush();
      parts.push({ raw: css.slice(i, j + 1) });
      i = j + 1;
    } else {
      code += ch;
      i++;
    }
  }
  flush();

  const out = parts
    .map((p) =>
      p.raw !== undefined
        ? p.raw
        : p.code
            .replace(/\s+/g, " ")
            .replace(/\s*([{};,>])\s*/g, "$1")
            .replace(/:\s+/g, ":")
            .replace(/\s+!important/g, "!important"),
    )
    .join("")
    .replace(/;}/g, "}")
    .replace(/\n\s+/g, "\n"); // une chaîne CSS ne contient jamais de retour à la ligne brut
  return out.trim() + "\n";
}

function outputs() {
  const css = bundle();
  return {
    "jellyflix.css": css,
    "jellyflix.min.css": minify(css),
  };
}

function build() {
  const started = Date.now();
  mkdirSync(DIST, { recursive: true });
  for (const [name, content] of Object.entries(outputs())) {
    writeFileSync(join(DIST, name), content);
    console.log(`  dist/${name}  ${(Buffer.byteLength(content) / 1024).toFixed(1)} Ko`);
  }
  console.log(`Construit en ${Date.now() - started} ms`);
}

function check() {
  const stale = Object.entries(outputs()).filter(([name, content]) => {
    const file = join(DIST, name);
    return !existsSync(file) || readFileSync(file, "utf8").replace(/\r\n?/g, "\n") !== content;
  });
  if (stale.length) {
    console.error(`dist/ n'est pas à jour (${stale.map(([n]) => n).join(", ")}) : lancez \`npm run build\` et commitez le résultat.`);
    process.exit(1);
  }
  console.log("dist/ est à jour.");
}

const args = process.argv.slice(2);
try {
  if (args.includes("--check")) {
    check();
  } else {
    build();
    if (args.includes("--watch")) {
      console.log("En attente de modifications dans src/… (Ctrl+C pour arrêter)");
      let timer;
      watch(SRC, { recursive: true }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          try {
            build();
          } catch (err) {
            console.error(`Erreur : ${err.message}`);
          }
        }, 100);
      });
    }
  }
} catch (err) {
  console.error(`Erreur : ${err.message}`);
  process.exit(1);
}
