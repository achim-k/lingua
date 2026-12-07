/**
 * Service worker registration and the "new version" notice.
 *
 * Each deploy ships a new sw.js. The browser fetches it when the app opens or comes back to the
 * front, and the new worker takes over at once (skipWaiting + clients.claim). The page that is open
 * still runs the old code, and lesson files of the old build are gone from the new cache and the
 * server, so we offer a reload as soon as the new worker is in control.
 */

const CHECK_EVERY_MS = 60 * 60 * 1000;

function showNotice(beforeReload: () => void): void {
  if (document.querySelector(".update-toast")) return;
  const box = document.createElement("div");
  box.className = "update-toast";
  box.setAttribute("role", "status");
  box.innerHTML = `<span>A new version of Lingua is available.</span>
    <button type="button" class="btn small" data-act="reload">Reload</button>
    <button type="button" class="btn small ghost" data-act="later">Later</button>`;
  box.addEventListener("click", (e) => {
    const act = (e.target as Element).closest<HTMLElement>("[data-act]")?.dataset.act;
    if (act === "reload") {
      beforeReload();
      location.reload();
    } else if (act === "later") {
      box.remove();
    }
  });
  document.body.append(box);
}

/** Registers the service worker and shows a reload notice when a new version takes over. */
export function watchForUpdates(beforeReload: () => void): void {
  if (!("serviceWorker" in navigator)) return;
  const sw = navigator.serviceWorker;
  // Without a controller this is the first install, not an update.
  const hadController = !!sw.controller;
  sw.addEventListener("controllerchange", () => {
    if (hadController) showNotice(beforeReload);
  });
  sw.register("./sw.js")
    .then((reg) => {
      const check = () => void reg.update().catch(() => undefined);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") check();
      });
      setInterval(check, CHECK_EVERY_MS);
    })
    .catch((err: unknown) => console.warn("Service worker failed", err));
}
