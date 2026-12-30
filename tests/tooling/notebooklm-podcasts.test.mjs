// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import {
  buildPodcastJob,
  readTopicPlans,
  readPublicAudio,
  reconcilePublishedJobs,
  isNotebookUrl,
  importSources,
  requestAudio,
  assertOutsideRepository,
  assertExpectedSources,
  shareNotebook,
  openAudioMenu,
  openPanel,
} from "../../scripts/notebooklm-podcasts.mjs";

const topic = {
  id: "skills",
  title: "Agent Skills",
  sourceUrls: ["https://example.org/skills", "https://example.org/evals"],
};

// Der Helfer hält die Bestätigung einer gespeicherten Linkfreigabe zwölf Sekunden offen
// und liest in jeder Runde bis zu fünf Sekunden.
const shareConfirmCeiling = 30_000;

it("keeps status and browser profiles outside the repository, including dot-prefixed children", () => {
  for (const directory of [".", "profile", "..status"])
    expect(() => assertOutsideRepository(resolve(directory))).toThrow();
  expect(() => assertOutsideRepository(resolve("../status"))).not.toThrow();
});

it("requires exactly the expected successfully imported original URLs", () => {
  const actual = topic.sourceUrls.map((url) => ({ url, ready: true }));
  expect(() => assertExpectedSources(actual, topic.sourceUrls)).not.toThrow();
  for (const sources of [
    actual.slice(1),
    [{ url: "https://wrong.example", ready: true }, actual[1]],
    [actual[0], actual[0]],
    [actual[0], { ...actual[1], ready: false }],
  ])
    expect(() => assertExpectedSources(sources, topic.sourceUrls)).toThrow();
});

it("waits for a durable notebook identity instead of recording the creating route", () => {
  expect(
    isNotebookUrl(
      "https://notebook.google.com/notebook/ae71e380-e0d3-4e72-b918-7d0640e22297",
    ),
  ).toBe(true);
  expect(isNotebookUrl("https://notebook.google.com/notebook/creating")).toBe(
    false,
  );
  expect(
    isNotebookUrl(
      "https://other.example/notebook/ae71e380-e0d3-4e72-b918-7d0640e22297",
    ),
  ).toBe(false);
});

it("selects only separate textual primary sources without executing the catalog", () => {
  const source = `import { unused } from "./not-executed";
    export const topics: Topics = { items: [{ id: "skills", title: "Agent Skills", sources: [
      { url: "https://example.org/skills", origin: "primary", mediaType: "text" },
      { url: "https://example.org/skills", origin: "primary", mediaType: "text" },
      { url: "https://example.org/video", origin: "primary", mediaType: "video" },
      { url: "https://example.org/audio", origin: "secondary", mediaType: "audio" },
      { url: "podcasts/skills.m4a", previousCompletionUrl: "https://example.org/original-audio", origin: "secondary", mediaType: "audio" },
      { url: "https://example.org/evals", origin: "primary", mediaType: "text" }
    ] }], paths: unused };`;
  expect(readTopicPlans(source)).toEqual([topic]);
  expect(readTopicPlans(source, { allSources: true })[0].sourceUrls).toEqual([
    "https://example.org/skills",
    "https://example.org/video",
    "https://example.org/audio",
    "podcasts/skills.m4a",
    "https://example.org/original-audio",
    "https://example.org/evals",
  ]);
});

it("builds the agreed name, audience, calendar period and stable job identity", () => {
  const job = buildPodcastJob(topic, "2026-10-21");
  expect(job.notebookName).toBe("Agent Skills - Primärquellen");
  expect(job.prompt).toContain(
    "Senior Java/Web-Entwickler mit KI im Oktober 2026",
  );
  expect(job.prompt).toContain("35 Minuten");
  expect(job.prompt).toContain("2026-04-21");
  expect(job.prompt).toContain("2026-10-21");
  expect(job.key).toBe(
    buildPodcastJob(
      { ...topic, sourceUrls: [...topic.sourceUrls].reverse() },
      "2026-10-22",
    ).key,
  );
  expect(job.key).not.toBe(buildPodcastJob(topic, "2026-11-21").key);
  expect(buildPodcastJob(topic, "2025-08-31").prompt).toContain("2025-02-28");
});

it("reads the generated title, real duration and source count instead of the requested length", () => {
  expect(
    readPublicAudio(
      "Agent Skills und Evals für verlässlichen Code",
      "Basierend auf 8 Quellen\n00:00 / 22:33",
    ),
  ).toEqual({
    title: "Agent Skills und Evals für verlässlichen Code",
    duration: "22:33",
    sourceCount: 8,
  });
  expect(() =>
    readPublicAudio("Agent Skills", "Audio-Zusammenfassung wird erstellt…"),
  ).toThrow();
  expect(() =>
    readPublicAudio("Agent Skills", "Basierend auf 8 Quellen\n00:00 / 00:00"),
  ).toThrow();
});

it("stops offering a podcast only when its audio URL is published under the matching topic", () => {
  const jobs = [
    {
      topicId: "skills",
      status: "ready",
      audio: { url: "https://example.org/audio" },
    },
    {
      topicId: "java",
      status: "ready",
      audio: { url: "https://example.org/audio" },
    },
    { topicId: "skills", status: "generating" },
  ];
  reconcilePublishedJobs(jobs, [
    { id: "skills", sourceUrls: ["https://example.org/audio"] },
  ]);
  expect(jobs.map((job) => job.status)).toEqual([
    "integrated",
    "ready",
    "generating",
  ]);
});

describe("responsive NotebookLM controls", () => {
  let browser;
  // Dem begrenzten Browserstart auch auf ausgelasteten CI-Runnern Zeit geben.
  beforeAll(async () => {
    browser = await chromium.launch({ headless: true, timeout: 30_000 });
  }, 45_000);
  afterAll(async () => {
    await browser?.close();
  });

  it.each([false, true])(
    "opens the audio menu without opening source menus (separate source actions: %s)",
    async (separateSources) => {
      const page = await browser.newPage();
      try {
        await page.setContent(
          `${separateSources ? '<button onclick="window.action=\'source\'">Mehr</button><button onclick="window.action=\'source\'">Mehr</button><div data-testid="artifact-more-button">' : ""}<button onclick="window.action='audio'">Mehr</button>${separateSources ? "</div>" : ""}`,
        );
        await openAudioMenu(page);
        expect(await page.evaluate(() => window.action)).toBe("audio");
      } finally {
        await page.close();
      }
    },
  );

  it.each([{ as: "button" }, { as: "tab" }])(
    "opens the panel whose accessible name is offered as %j",
    async ({ as: role }) => {
      const page = await browser.newPage();
      page.setDefaultTimeout(500);
      try {
        await page.setContent(
          role === "tab"
            ? `<div role="tablist"><button role="tab" aria-selected="false" onclick="window.opened='tab';this.setAttribute('aria-selected','true');document.getElementById('control').hidden=false">Studio</button></div><button id="control" hidden>Audio-Zusammenfassung</button>`
            : `<button onclick="window.opened='button';document.getElementById('control').hidden=false">Studio</button><button id="control" hidden>Audio-Zusammenfassung</button>`,
        );
        await openPanel(page, "Studio");
        expect(await page.evaluate(() => window.opened)).toBe(role);
        expect(
          await page
            .getByRole("button", { name: /^Audio-Zusammenfassung/ })
            .isVisible(),
        ).toBe(true);
      } finally {
        await page.close();
      }
    },
  );

  it("resumes existing sources without importing them again when checkbox labels differ", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      // Favicon-URLs sind hier nur Testdaten für den Quellenabgleich.
      await page.route("**/*", (route) => route.abort());
      await page.setContent(`<button onclick="window.imports=(window.imports||0)+1">Quelle hinzufügen</button>
        <input type="checkbox" checked aria-label="Alle Quellen auswählen">
        ${topic.sourceUrls.map((url, index) => `<div class="single-source-container"><button class="source-stretched-button">Quelle ${index}</button><img class="favicon-icon" src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(url)}"><input type="checkbox" checked aria-label="Quelle ${index}"></div>`).join("")}`);
      const job = buildPodcastJob(topic, "2026-10-21");
      expect(await importSources(page, job, () => {})).toBe(true);
      expect(await page.evaluate(() => window.imports ?? 0)).toBe(0);
      await page
        .locator("img.favicon-icon")
        .first()
        .evaluate((image) => {
          image.src =
            "https://www.google.com/s2/favicons?domain=https://wrong.example";
        });
      await expect(importSources(page, job, () => {})).rejects.toThrow(
        /Original-URLs/,
      );
      expect(await page.evaluate(() => window.imports ?? 0)).toBe(0);
    } finally {
      await page.close();
    }
  });

  it.each([
    { initial: "restricted", ignoreSave: false },
    { initial: "link", ignoreSave: false },
    { initial: "restricted", ignoreSave: true },
    { initial: "restricted", ignoreSave: false, delayed: true },
  ])(
    "rereads persisted access with stale local sharing state: %j",
    async ({ initial, ignoreSave, delayed }) => {
      const page = await browser.newPage();
      page.setDefaultTimeout(500);
      try {
        await page.setContent(`<button onclick="document.querySelector('dialog').showModal();document.querySelector('[role=combobox]').setAttribute('aria-label',window.access==='link'?'Nutzer mit einem Link':'Eingeschränkt')">Notebook freigeben</button>
        <dialog><button role="combobox" aria-label="Eingeschränkt" onclick="document.querySelector('[role=option]').hidden=false">Zugriff</button><button role="option" hidden onclick="window.selected='link';document.querySelector('[role=combobox]').setAttribute('aria-label','Nutzer mit einem Link');this.hidden=true">Linkzugriff</button>
        <label><input type="checkbox" aria-label="check_box" checked>Kopieren</label>
        <button onclick="window.access=window.selected;window.saved=(window.saved||0)+1;document.querySelector('dialog').close()">Speichern</button><button onclick="document.querySelector('dialog').close()">Fertig</button></dialog>`);
        const job = { shared: true };
        await page.evaluate(
          ({ initial, ignoreSave, delayed }) => {
            window.access = initial;
            if (initial === "link")
              document.querySelector("input").checked = false;
            if (ignoreSave)
              document.querySelector(
                'button[onclick*="window.access=window.selected"]',
              ).onclick = () => document.querySelector("dialog").close();
            if (delayed) {
              const open = document.querySelector("button");
              open.onclick = () => {
                const combo = document.querySelector("[role=combobox]");
                combo.setAttribute("aria-label", "Eingeschränkt");
                document.querySelector("dialog").showModal();
                setTimeout(
                  () =>
                    combo.setAttribute(
                      "aria-label",
                      window.access === "link"
                        ? "Nutzer mit einem Link"
                        : "Eingeschränkt",
                    ),
                  120,
                );
              };
            }
          },
          { initial, ignoreSave, delayed },
        );
        if (ignoreSave)
          await expect(shareNotebook(page, job, () => {})).rejects.toThrow(
            /Linkfreigabe/,
          );
        else {
          await shareNotebook(page, job, () => {});
          expect(await page.evaluate(() => window.access)).toBe("link");
          expect(await page.evaluate(() => window.saved ?? 0)).toBe(
            initial === "link" ? 0 : 1,
          );
        }
        expect(await page.getByRole("dialog").isVisible()).toBe(false);
      } finally {
        await page.close();
      }
    },
    // Ohne gespeicherte Freigabe prüft der Helfer das Bestätigen bis zum Zeitfenster ab.
    shareConfirmCeiling,
  );

  it("selects verified source checkboxes even when source buttons overlay their pointer area", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      await page.route("**/*", (route) => route.abort());
      await page.setContent(`<button>Quelle hinzufügen</button><input type="checkbox" aria-label="Alle Quellen auswählen">
        ${topic.sourceUrls.map((url, index) => `<div class="single-source-container" style="position:relative"><input type="checkbox" aria-label="Quelle ${index}"><img class="favicon-icon" src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(url)}"><button style="position:absolute;inset:0">Quelle öffnen</button></div>`).join("")}`);
      const job = buildPodcastJob(topic, "2026-11-29");
      expect(await importSources(page, job, () => {})).toBe(true);
      expect(
        await page.locator(".single-source-container input:checked").count(),
      ).toBe(2);
    } finally {
      await page.close();
    }
  });

  it("verifies persisted link access using its accessible name rather than an aria-label attribute", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      await page.setContent(
        `<button onclick="document.querySelector('dialog').showModal()">Notebook freigeben</button><dialog><button role="combobox" aria-labelledby="access"><span id="access">Nutzer mit einem Link</span></button><label><input type="checkbox">Kopien zulassen</label><button onclick="document.querySelector('dialog').close()">Schließen</button></dialog>`,
      );
      const job = {};
      await shareNotebook(page, job, () => {});
      expect(job.shared).toBe(true);
    } finally {
      await page.close();
    }
  });

  it("refreshes the sharing dialog when its first reopening still shows the previous permission", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      await page.setContent(`<button onclick="window.opens++;document.querySelector('input').checked=window.opens===2;document.querySelector('dialog').showModal()">Notebook freigeben</button>
        <dialog><button role="combobox" aria-label="Nutzer mit einem Link">Zugriff</button><label><input type="checkbox">Kopien zulassen</label><button onclick="document.querySelector('dialog').close()">Schließen</button></dialog><script>window.opens=0;</script>`);
      const job = {};
      await shareNotebook(page, job, () => {});
      expect(job.shared).toBe(true);
      expect(await page.evaluate(() => window.opens)).toBeGreaterThanOrEqual(3);
    } finally {
      await page.close();
    }
  });

  it(
    "waits for link access that persists only after a brief stale dialog state",
    async () => {
      const page = await browser.newPage();
      page.setDefaultTimeout(1000);
      try {
        await page.setContent(`<button onclick="window.openShare()">Notebook freigeben</button>
        <dialog>
          <button role="combobox" id="access" aria-label="Eingeschränkt" onclick="document.querySelector('[role=option]').hidden=false">Zugriff</button>
          <button role="option" hidden onclick="document.querySelector('#access').setAttribute('aria-label','Nutzer mit einem Link')">Linkzugriff</button>
          <label><input type="checkbox">Kopien zulassen</label>
          <button onclick="window.saved=(window.saved||0)+1;window.persistAt=Date.now()+3500;document.querySelector('dialog').close()">Speichern</button>
          <button onclick="document.querySelector('dialog').close()">Fertig</button>
        </dialog>
        <script>window.saved=0;window.persistAt=0;window.openShare=()=>{const access=document.querySelector('#access');access.setAttribute('aria-label',window.saved&&Date.now()>window.persistAt?'Nutzer mit einem Link':'Eingeschränkt');document.querySelector('dialog').showModal();};</script>`);
        const job = {};
        await shareNotebook(page, job, () => {});
        expect(job.shared).toBe(true);
        expect(await page.evaluate(() => window.saved)).toBe(1);
      } finally {
        await page.close();
      }
    },
    shareConfirmCeiling,
  );

  it.each([false, true])(
    "persists a late copying change and rereads saved state (ignored save: %s)",
    async (ignoreSave) => {
      const page = await browser.newPage();
      page.setDefaultTimeout(1000);
      try {
        await page.setContent(`<button onclick="window.openSharing()">Notebook freigeben</button>
        <dialog><button role="combobox" aria-label="Nutzer mit einem Link">Zugriff</button>
        <label hidden><input type="checkbox">Kopien zulassen</label>
        <button onclick="window.saves++;if(!window.ignoreSave)window.savedCopy=document.querySelector('input').checked;document.querySelector('dialog').close()">Speichern</button>
        <button onclick="document.querySelector('dialog').close()">Schließen</button></dialog>
        <script>window.savedCopy=true;window.saves=0;window.openSharing=()=>{document.querySelector('input').checked=window.savedCopy;document.querySelector('label').hidden=true;document.querySelector('dialog').showModal();setTimeout(()=>document.querySelector('label').hidden=false,450);};</script>`);
        await page.evaluate((value) => {
          window.ignoreSave = value;
        }, ignoreSave);
        const job = {};
        if (ignoreSave) {
          await expect(shareNotebook(page, job, () => {})).rejects.toThrow(
            /Linkfreigabe/,
          );
          expect(job.shared).not.toBe(true);
        } else {
          await shareNotebook(page, job, () => {});
          expect(await page.evaluate(() => window.savedCopy)).toBe(false);
          expect(await page.evaluate(() => window.saves)).toBe(1);
        }
      } finally {
        await page.close();
      }
    },
    shareConfirmCeiling,
  );

  for (const variant of [
    {
      width: 1100,
      height: 850,
      generate: "Jetzt generieren",
      language: "Sprache auswählen",
      languageButton: true,
      lengthButton: true,
      date: "2026-12-10",
      spokenDate: "Anfang Dezember 2026",
    },
    {
      width: 800,
      height: 650,
      generate: "Später generieren",
      language: "Sprache auswählen",
      lengthButton: true,
      shortLength: true,
      scheduled: true,
      date: "2026-12-10",
      spokenDate: "Anfang Dezember 2026",
    },
    {
      width: 430,
      height: 700,
      generate: "Jetzt generieren",
      language: "Sprache auswählen",
      date: "2032-11-01",
      spokenDate: "Anfang November 2032",
    },
    {
      width: 800,
      height: 650,
      generate: "Erstellen",
      language: "Sprache",
      delayed: true,
      date: "2026-12-10",
      spokenDate: "Anfang Dezember 2026",
    },
    {
      width: 1600,
      height: 800,
      generate: "Später generieren",
      language: "Sprache auswählen",
      scheduled: true,
      date: "2027-01-11",
      spokenDate: "Mitte Januar 2027",
    },
    {
      width: 800,
      height: 650,
      generate: "Später generieren",
      language: "Ausgabesprache",
      scheduled: true,
      instantDisabled: true,
      date: "2028-02-20",
      spokenDate: "Mitte Februar 2028",
      resumed: true,
    },
    {
      width: 800,
      height: 650,
      generate: "Erstellen",
      language: "Sprache auswählen",
      languageButton: true,
      date: "2028-02-21",
      spokenDate: "Ende Februar 2028",
    },
  ]) {
    it(`submits the configured audio once with ${variant.generate} (length menu: ${variant.lengthButton ?? false}, short: ${variant.shortLength ?? false})`, async () => {
      const page = await browser.newPage({
        viewport: { width: variant.width, height: variant.height },
      });
      page.setDefaultTimeout(1500);
      try {
        await page.route("**/*", (route) => route.abort());
        await page.setContent(`
          <button>Quelle hinzufügen</button>
          ${topic.sourceUrls.map((url, index) => `<div class="single-source-container"><img class="favicon-icon" src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(url)}"><input type="checkbox" checked aria-label="Quelle ${index}"></div>`).join("")}
          <button id="studio" onclick="document.querySelector('section').hidden=false">Studio</button>
          <section hidden>
            <button onclick="document.querySelector('dialog').showModal()">Audio-Zusammenfassung</button>
          </section>
          <dialog>
            <label><input type="radio" name="format" checked>Detaillierte Analyse</label>
            ${variant.lengthButton ? `<button id="length" aria-label="Länge ${variant.shortLength ? "Kurz" : "Standard"}" onclick="document.querySelector('[role=menuitemradio][data-length]').hidden=false"><span aria-hidden="true">keyboard_arrow_down</span>${variant.shortLength ? "Kurz" : "Standard"}</button><button role="menuitemradio" data-length hidden onclick="document.querySelector('#length').setAttribute('aria-label','Länge Standard');document.querySelector('#length').textContent='keyboard_arrow_downStandard';this.hidden=true">Standard</button>` : '<label><input type="radio" name="length" checked>Standard</label>'}
            ${variant.languageButton ? '<button id="language" onclick="document.querySelector(\'[role=menuitemradio]:not([data-length])\').hidden=false">Sprache auswählen Englisch</button><button role="menuitemradio" hidden onclick="document.querySelector(\'#language\').textContent=\'Sprache auswählen Deutsch\';this.hidden=true">Deutsch</button>' : `<label>${variant.language}<select aria-label="${variant.language}"><option ${variant.delayed ? "" : "selected"}>Deutsch</option><option ${variant.delayed ? "selected" : ""}>Englisch</option></select></label>`}
            <button>${variant.lengthButton ? "Quellen " : ""}2 Quellen</button>
            <label>Worauf sollen sich die KI‑Moderatoren in dieser Folge konzentrieren?<textarea></textarea></label>
            <button disabled>Upgrade</button>
            ${variant.instantDisabled ? "<button disabled>Jetzt generieren</button>" : ""}
            <button ${variant.delayed ? "hidden" : ""} id="generate" onclick="window.submissions=(window.submissions||0)+1;window.submittedPrompt=document.querySelector('textarea').value;window.language=document.querySelector('select')?.value ?? document.querySelector('#language').textContent.replace('Sprache auswählen ','');document.querySelector('dialog').close();document.querySelector('section').innerHTML='<button>Audio-Zusammenfassung</button><button disabled>${variant.scheduled ? `${topic.title} - Primärquellen Geplant für nach 9pm` : "Audio-Zusammenfassung wird erstellt… Kommen Sie in ein paar Minuten wieder"}</button>'">${variant.generate}</button>
          </dialog>
          <style>@media (min-width: 1000px) {#studio {display:none}}</style>
          <script>if(innerWidth>=1000)document.querySelector('section').hidden=false;setTimeout(()=>document.querySelector('#generate').hidden=false,120);</script>
        `);
        const job = variant.resumed
          ? {
              notebookName: "Agent Skills - Primärquellen",
              sourceUrls: topic.sourceUrls,
              date: variant.date,
              status: "imported",
              prompt:
                "Erstellt einen deutschsprachigen Podcast zum Thema Agent Skills.",
            }
          : buildPodcastJob(topic, variant.date);
        const checkpoints = [];
        await requestAudio(page, job, () => checkpoints.push(job.status));
        expect(job.status).toBe("generating");
        expect(checkpoints).toContain("submitting");
        expect(await page.evaluate(() => window.language)).toBe("Deutsch");
        expect(await page.evaluate(() => window.submittedPrompt)).toBe(
          `${job.prompt} Nennt im Gespräch einmal beiläufig „${variant.spokenDate}“ als zeitliche Einordnung dieser Folge.`,
        );
        await requestAudio(page, job, () => {});
        expect(await page.evaluate(() => window.submissions)).toBe(1);
      } finally {
        await page.close();
      }
    });
  }

  it("rejects a missing original source before submitting, despite matching displayed count", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      await page.setContent(
        "<button>Quelle hinzufügen</button><button>Audio-Zusammenfassung</button>",
      );
      const job = buildPodcastJob(topic, "2026-11-29");
      await expect(requestAudio(page, job, () => {})).rejects.toThrow(
        /Original-URLs/,
      );
      expect(job.status).not.toBe("submitting");
    } finally {
      await page.close();
    }
  });

  it("rechecks an uncertain submission without submitting again", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      await page.setContent("<button>Audio-Zusammenfassung</button>");
      const job = { status: "submitting" };
      await requestAudio(page, job, () => {});
      expect(job.status).toBe("submitting");
      await page.evaluate(() =>
        setTimeout(() => {
          const pending = document.createElement("button");
          pending.disabled = true;
          pending.textContent = "Audio-Zusammenfassung geplant";
          document.body.append(pending);
        }, 120),
      );
      await requestAudio(page, job, () => {});
      expect(job.status).toBe("generating");
    } finally {
      await page.close();
    }
  });

  it("leaves an existing completed audio for an explicit check instead of submitting another", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(500);
    try {
      await page.setContent(
        "<button>Audio-Zusammenfassung</button><button>Git sinnvoll aufteilen 18:24 · Detaillierte Analyse</button>",
      );
      const job = buildPodcastJob(topic, "2026-11-29");
      await requestAudio(page, job, () => {});
      expect(job.status).toBe("ready");
      expect(job.audio).toBeUndefined();
    } finally {
      await page.close();
    }
  });

  it("does not submit when no free action is available", async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(200);
    try {
      await page.route("**/*", (route) => route.abort());
      await page.setContent(`<button>Quelle hinzufügen</button>
        ${topic.sourceUrls.map((url) => `<div class="single-source-container"><img class="favicon-icon" src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(url)}"><input type="checkbox" checked></div>`).join("")}
        <button onclick="document.querySelector('dialog').showModal()">Audio-Zusammenfassung</button>
        <dialog><label><input type="radio" checked>Detaillierte Analyse</label><label><input type="radio" checked>Standard</label><select aria-label="Sprache"><option>Deutsch</option></select><button>2 Quellen</button><label>Worauf sollen sich die KI‑Moderatoren in dieser Folge konzentrieren?<textarea></textarea></label><button disabled>Jetzt generieren</button><button onclick="window.paid=true">Upgrade</button></dialog>`);
      const job = buildPodcastJob(topic, "2026-11-29");
      await expect(requestAudio(page, job, () => {})).rejects.toThrow();
      expect(job.status).not.toBe("submitting");
      expect(await page.evaluate(() => window.paid)).toBeUndefined();
    } finally {
      await page.close();
    }
  });
});
