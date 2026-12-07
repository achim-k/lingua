import { $ } from "./util.ts";

/** In-page confirm dialog (window.confirm is blocked in some installed-app contexts). */
export function ask(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    const d = $("#dialog");
    $("#dialog-text").textContent = text;
    d.hidden = false;
    const yes = $<HTMLButtonElement>("#dialog-yes");
    const no = $<HTMLButtonElement>("#dialog-no");
    yes.focus();
    const done = (v: boolean) => {
      d.hidden = true;
      resolve(v);
    };
    yes.onclick = () => done(true);
    no.onclick = () => done(false);
  });
}
