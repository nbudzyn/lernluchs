import { writeFileSync } from "node:fs";
import { cpus, freemem, totalmem } from "node:os";
import { test as base } from "@playwright/test";
import type {
  ConsoleMessage,
  Frame,
  Page,
  Request,
  Response,
  TestInfo,
} from "@playwright/test";

export function startDiagnostics(page: Page, testInfo: TestInfo) {
  const path = testInfo.outputPath("diagnostics.json");
  const started = performance.now();
  const events: { atMs: number; type: string; detail: string }[] = [];
  const checkpoints: { label: string; atMs: number; state: unknown }[] = [];
  const resources: ReturnType<typeof resourceSample>[] = [];
  const pending = new Map<
    Request,
    { url: string; type: string; atMs: number }
  >();
  let droppedEvents = 0;
  let stopped = false;
  let lastSample = started;

  function elapsed() {
    return Math.round(performance.now() - started);
  }
  function record(type: string, detail: string) {
    if (events.length < 1000) events.push({ atMs: elapsed(), type, detail });
    else droppedEvents++;
  }
  function resourceSample() {
    const now = performance.now();
    const sample = {
      atMs: elapsed(),
      sampleGapMs: Math.round(now - lastSample),
      freeMemoryBytes: freemem(),
      totalMemoryBytes: totalmem(),
      // Cumulative counters: differences show host load, not just this worker.
      systemCpu: cpus().map(({ times }) => times),
      workerCpu: process.cpuUsage(),
      workerMemory: process.memoryUsage(),
    };
    lastSample = now;
    return sample;
  }
  function persist() {
    writeFileSync(
      path,
      JSON.stringify({
        title: testInfo.title,
        project: testInfo.project.name,
        workers: testInfo.config.workers,
        workerIndex: testInfo.workerIndex,
        retry: testInfo.retry,
        startedAt: new Date(Date.now() - elapsed()).toISOString(),
        status: testInfo.status,
        events,
        droppedEvents,
        pendingRequests: [...pending.values()],
        checkpoints,
        resources,
      }),
    );
  }
  function sample() {
    resources.push(resourceSample());
    if (resources.length > 300) resources.shift();
    persist();
  }

  const onNavigation = (frame: Frame) => {
    if (frame === page.mainFrame()) record("navigation", frame.url());
  };
  const onRequest = (request: Request) => {
    pending.set(request, {
      url: request.url(),
      type: request.resourceType(),
      atMs: elapsed(),
    });
    record("request", `${request.resourceType()} ${request.url()}`);
  };
  const onResponse = (response: Response) =>
    record("response", `${response.status()} ${response.url()}`);
  const onFinished = (request: Request) => pending.delete(request);
  const onFailed = (request: Request) => {
    record("requestfailed", `${request.url()} ${request.failure()?.errorText}`);
    pending.delete(request);
  };
  const onError = (error: Error) => record("pageerror", error.message);
  const onConsole = (message: ConsoleMessage) => {
    if (["error", "warning"].includes(message.type()))
      record("console", message.text());
  };
  const onCrash = () => record("crash", page.url());
  page.on("framenavigated", onNavigation);
  page.on("request", onRequest);
  page.on("response", onResponse);
  page.on("requestfinished", onFinished);
  page.on("requestfailed", onFailed);
  page.on("pageerror", onError);
  page.on("console", onConsole);
  page.on("crash", onCrash);
  sample();
  const timer = setInterval(sample, 1000);
  timer.unref();

  return {
    async checkpoint(label: string) {
      record("checkpoint-start", label);
      persist();
      const state = await page.evaluate(() => ({
        url: location.href,
        readyState: document.readyState,
        text: document.body.innerText.slice(0, 20_000),
        storage: Object.fromEntries(
          Object.keys(localStorage).map((key) => [
            key,
            localStorage.getItem(key),
          ]),
        ),
        navigation: performance
          .getEntriesByType("navigation")
          .map((entry) => entry.toJSON()),
        requests: performance
          .getEntriesByType("resource")
          .map((entry) => entry.toJSON()),
      }));
      checkpoints.push({ label, atMs: elapsed(), state });
      persist();
    },
    async stop() {
      if (stopped) return;
      stopped = true;
      clearInterval(timer);
      page.off("framenavigated", onNavigation);
      page.off("request", onRequest);
      page.off("response", onResponse);
      page.off("requestfinished", onFinished);
      page.off("requestfailed", onFailed);
      page.off("pageerror", onError);
      page.off("console", onConsole);
      page.off("crash", onCrash);
      sample();
      await testInfo.attach("diagnostics", {
        path,
        contentType: "application/json",
      });
    },
  };
}

export const test = base.extend<{
  diagnose: (label: string) => Promise<void>;
}>({
  diagnose: [
    async ({ page }, use, testInfo) => {
      const diagnostics = startDiagnostics(page, testInfo);
      try {
        await use((label) => diagnostics.checkpoint(label));
      } finally {
        await diagnostics.stop();
      }
    },
    { auto: true },
  ],
});
