import { $maybe } from "./util.ts";

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<unknown>;
}

let installEvent: InstallPrompt | null = null;
window.addEventListener("beforeinstallprompt", (e) => {
  // Keep the prompt for our own Install button instead of Chrome's mini-infobar.
  e.preventDefault();
  installEvent = e as InstallPrompt;
  const btn = $maybe("#install");
  if (btn) btn.hidden = false;
});
window.addEventListener("appinstalled", () => {
  installEvent = null;
  const btn = $maybe("#install");
  if (btn) btn.hidden = true;
});

/** Install button, shown once the browser offers installation. */
export const installButton = (cls = "btn ghost"): string =>
  `<button type="button" class="${cls}" id="install" ${installEvent ? "" : "hidden"}>Install app</button>`;

/** Hint for iPhone and iPad, where Safari has no install prompt. */
export function installHint(): string {
  const nav = navigator as Navigator & { standalone?: boolean };
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !nav.standalone;
  return isIOS
    ? `<p class="notice">To install on iPhone: tap the Share button in Safari, then "Add to Home Screen".</p>`
    : "";
}

/** Wires the button rendered by installButton(). */
export function wireInstall(): void {
  const install = $maybe<HTMLButtonElement>("#install");
  if (!install) return;
  install.onclick = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null;
    install.hidden = true;
  };
}
