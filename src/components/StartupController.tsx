import { useEffect } from "react";

/** Dismiss the static startup overlay once the React route and hero poster
 * are ready. The HTML determines whether to show the overlay once per tab session.
 */
export default function StartupController() {
  useEffect(() => {
    const cover = document.getElementById("twin-startup");
    const root = document.getElementById("root");
    if (!cover || !root) return;

    const started = Number(cover.dataset.started) || performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = reduced ? 0 : 300;
    let poll: number | undefined;
    let exit: number | undefined;

    const release = () => {
      cover.remove();
      root.inert = false;
      root.removeAttribute("aria-busy");
      document.documentElement.classList.remove("twin-startup-pending");
    };

    const check = () => {
      if (!cover.isConnected) return;
      const routeReady = Boolean(root.querySelector("main, h1"));
      const poster = root.querySelector<HTMLImageElement>(".twin-cinematic-poster");
      const posterReady = !poster || poster.complete;
      const elapsed = performance.now() - started;

      // Wait briefly for actual content, but never hold a ready page for
      // network media if the poster can't load. Reduced motion has no delay.
      if ((routeReady && posterReady && elapsed >= minDuration) || elapsed >= 2300) {
        cover.classList.add("twin-startup-exit");
        cover.setAttribute("aria-hidden", "true");
        exit = window.setTimeout(release, reduced ? 0 : 200);
      } else {
        poll = window.setTimeout(check, 45);
      }
    };
    check();

    return () => {
      if (poll !== undefined) window.clearTimeout(poll);
      if (exit !== undefined) window.clearTimeout(exit);
    };
  }, []);

  return null;
}
