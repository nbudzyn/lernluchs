import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const GITLEAKS_VERSION = "8.30.1";
export const GITLEAKS_LINUX_ASSET = {
  file: `gitleaks_${GITLEAKS_VERSION}_linux_x64.tar.gz`,
  sha256: "551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb",
};
export const GITLEAKS_CHECKSUMS_URL = `https://github.com/gitleaks/gitleaks/releases/download/v${GITLEAKS_VERSION}/gitleaks_${GITLEAKS_VERSION}_checksums.txt`;

const MAX_REPORTED_LINES = 20;
const MAX_REPORTED_LINE_LENGTH = 240;
const REDACTION_MARKER = "REDACTED";

const usage = () =>
  [
    "Aufruf: node scripts/check-secrets.mjs range <base> <head>  (nur der neuen Commits)",
    "        node scripts/check-secrets.mjs history               (gesamte Historie)",
    `Geprüft mit Gitleaks ${GITLEAKS_VERSION}, freigegeben in der aktiven Spec.`,
  ].join("\n");

export function buildGitleaksArgs({
  scope,
  base,
  head,
  reportPath,
  ignorePath,
}) {
  const args = ["git", "--no-banner", "--redact", "--report-format", "json"];
  if (ignorePath) args.push("--gitleaks-ignore-path", ignorePath);
  if (scope === "range") args.push(`--log-opts=${base}..${head}`);
  args.push("--report-path", reportPath);
  return args;
}

// Der veröffentlichte Bericht nutzt PascalCase; die Rückfallkette hält den Leser
// unabhängig davon, ob eine Fassung camelCase liefert.
const reportField = (entry, pascalName, camelName) =>
  entry[pascalName] ?? entry[camelName];

const truncate = (text) =>
  text.length > MAX_REPORTED_LINE_LENGTH
    ? `${text.slice(0, MAX_REPORTED_LINE_LENGTH)}…`
    : text;

function secretSnippet(value) {
  const text = String(value ?? "");
  return text.length <= 6 ? "***" : `${text.slice(0, 4)}…`;
}

// `--redact` schwärzt nur den getroffenen Wert, nicht die übrige Zeile. Andere
// wörtliche Texte derselben Zeile wären ungeschwärzt und würden hier mit ins
// Protokoll wandern.
const maskUnredactedLiterals = (text) =>
  text.replaceAll(/(["'])([^"']*)\1/g, (literal, quote, inner) =>
    inner.includes(REDACTION_MARKER)
      ? literal
      : `${quote}${REDACTION_MARKER}${quote}`,
  );

// Trifft das Schwärzungszeichen den Wert, ist die Zeile ungefährlich und sagt
// dem Leser mehr als die ersten Zeichen des Schlüsselworts vor der Schwärzung.
function matchHint(value) {
  const text = String(value ?? "");
  if (!text.includes(REDACTION_MARKER)) return secretSnippet(text);
  return truncate(maskUnredactedLiterals(text));
}

// Ohne diese Zeile wäre ein Lauf mit Freigabeliste im Protokoll nicht von einem
// Lauf ohne Freigaben zu unterscheiden. Gezählt werden die Einträge der Liste,
// nicht etwa unterdrückte Befunde.
function releaseNote(ignorePath) {
  if (!ignorePath) return undefined;
  const entries = readFileSync(ignorePath, "utf8")
    .split("\n")
    .filter((line) => line.trim() && !line.trim().startsWith("#")).length;
  return `Freigabeliste: ${entries} Eintrag/Einträge aus ${ignorePath}`;
}

function describeFindings(reportPath) {
  let entries;
  try {
    entries = JSON.parse(readFileSync(reportPath, "utf8"));
  } catch {
    return { kind: "unreadable", lines: [] };
  }
  if (!Array.isArray(entries)) return { kind: "unreadable", lines: [] };
  if (entries.length === 0) return { kind: "clean", lines: [] };
  const lines = entries.map((entry) => {
    const rule = reportField(entry, "RuleID", "ruleId") ?? "unbekannte Regel";
    const file = reportField(entry, "File", "file");
    const startLine = reportField(entry, "StartLine", "startLine");
    const commit = reportField(entry, "Commit", "commit");
    const location = file
      ? `${file}${startLine ? `:${startLine}` : ""}`
      : "(ohne Dateiangabe)";
    const where = commit ? ` in Commit ${commit.slice(0, 12)}` : "";
    const match =
      reportField(entry, "Match", "match") ??
      reportField(entry, "Secret", "secret");
    return `- ${rule}: ${location}${where}, Treffer ${matchHint(match)}`;
  });
  return { kind: "findings", lines };
}

function shortenToolOutput(scan) {
  return `${scan.stderr ?? ""}${scan.stdout ?? ""}`
    .trim()
    .split("\n")
    .filter(Boolean)
    .slice(-MAX_REPORTED_LINES)
    .map(truncate);
}

const defaultRun = (command, args, options) =>
  spawnSync(command, args, {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    ...options,
  });

export function checkSecrets({
  scope,
  base,
  head,
  cwd = process.cwd(),
  env = process.env,
  run = defaultRun,
}) {
  if (scope !== "range" && scope !== "history")
    return { exitCode: 2, output: [usage()] };
  if (scope === "range" && !(base && head))
    return { exitCode: 2, output: [usage()] };
  if (scope === "history" && (base || head))
    return { exitCode: 2, output: [usage()] };

  const scanner = env.LERNLUCHS_GITLEAKS || "gitleaks";
  const unreachable = (reason) => ({
    exitCode: 1,
    output: [
      `Gitleaks ${GITLEAKS_VERSION} ist nicht erreichbar (versucht: ${scanner}${reason}). ` +
        "Das Skript lädt nichts herunter. Stellen Sie das freigegebene Binary außerhalb " +
        "des Repositorys bereit und zeigen Sie mit LERNLUCHS_GITLEAKS auf die ausführbare " +
        `Datei. Veröffentlichte Prüfsummen: ${GITLEAKS_CHECKSUMS_URL}`,
    ],
  });

  if (scope === "range") {
    for (const commit of [base, head]) {
      const verified = run(
        "git",
        ["rev-parse", "--verify", `${commit}^{commit}`],
        {
          cwd,
        },
      );
      if (verified.error || verified.status !== 0)
        return {
          exitCode: 1,
          output: [
            `Commit ${commit} ist in diesem Arbeitsbaum nicht vorhanden. Bei einem ersten ` +
              "Push auf `main` oder nach einem Force-Push ist die Grundlage nicht " +
              "erreichbar; dann die gesamte Historie prüfen.",
          ],
        };
    }
  }

  const countRange = scope === "range" ? `${base}..${head}` : "HEAD";
  const counted = run("git", ["rev-list", "--count", countRange], { cwd });
  if (counted.error || counted.status !== 0)
    return {
      exitCode: 1,
      output: [`Geprüfte Commitmenge nicht ermittelbar (${countRange}).`],
    };
  const commitCount = counted.stdout.trim().split("\n").pop() ?? "0";

  const version = run(scanner, ["version"], { cwd });
  if (version.error)
    return unreachable(`, Fehler ${version.error.code ?? "unbekannt"}`);
  const versionOutput = `${version.stdout ?? ""}${version.stderr ?? ""}`.trim();
  if (version.status !== 0 || !versionOutput.includes(GITLEAKS_VERSION))
    return {
      exitCode: 1,
      output: [
        `Gitleaks ${GITLEAKS_VERSION} erwartet, gefunden: ${versionOutput || "keine Ausgabe"}.`,
        `Veröffentlichte Prüfsummen: ${GITLEAKS_CHECKSUMS_URL}`,
      ],
    };

  const reportDirectory = mkdtempSync(join(tmpdir(), "lernluchs-secrets-"));
  const reportPath = join(reportDirectory, "gitleaks.json");
  // Die Freigabeliste liegt im Repository-Stamm. Ein Aufruf aus einem
  // Unterordner würde sie sonst übersehen und Befunde melden, die längst
  // freigegeben sind.
  const root = run("git", ["rev-parse", "--show-toplevel"], { cwd });
  const topLevel =
    root.error || root.status !== 0 ? "" : `${root.stdout ?? ""}`.trim();
  const repositoryRoot = topLevel ? resolve(topLevel) : cwd;
  const ignoreCandidate = join(repositoryRoot, ".gitleaksignore");
  const ignorePath = existsSync(ignoreCandidate) ? ignoreCandidate : undefined;
  const scan = run(
    scanner,
    buildGitleaksArgs({ scope, base, head, reportPath, ignorePath }),
    { cwd },
  );
  const scopeLabel = scope === "range" ? `range ${base}..${head}` : "history";
  const scanned = `${scopeLabel}, ${commitCount} Commit(s) gezählt`;
  const released = releaseNote(ignorePath);
  const notes = released ? [released] : [];
  const findings = describeFindings(reportPath);

  if (findings.kind === "findings")
    return {
      exitCode: 1,
      output: [
        `Secret-Scan (${scanned}): ${findings.lines.length} Befund/Befunde.`,
        ...findings.lines,
        ...notes,
        `Bericht (außerhalb des Repositorys): ${reportPath}`,
      ],
    };
  if (scan.error || scan.status !== 0)
    return {
      exitCode: 1,
      output: [
        `Secret-Scan (${scanned}) fehlgeschlagen (Exitcode ${scan.status ?? "unbekannt"}).`,
        findings.kind === "unreadable"
          ? "Bericht nicht lesbar - Befunde können nicht ausgeschlossen werden."
          : "Bericht ohne Befunde; der Fehler liegt außerhalb des Berichts.",
        ...notes,
        ...shortenToolOutput(scan),
      ],
    };

  rmSync(reportDirectory, { recursive: true, force: true });
  return {
    exitCode: 0,
    output: [`Secret-Scan (${scanned}): keine Befunde.`, ...notes],
  };
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const [scope, base, head, ...rest] = process.argv.slice(2);
  const result = rest.length
    ? { exitCode: 2, output: [usage()] }
    : checkSecrets({ scope, base, head });
  const target = result.exitCode === 0 ? process.stdout : process.stderr;
  target.write(`${result.output.join("\n")}\n`);
  process.exitCode = result.exitCode;
}
