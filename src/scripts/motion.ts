/*
 * Scroll and pointer effects. Each one looks for its data attribute and does
 * nothing when the page has none. Under reduced motion the marquee rests.
 */

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const all = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & Element>(selector)) as T[];

/* ---------- Header: hides going down, returns going up ---------- */

const header = document.querySelector<HTMLElement>("[data-header]");
let lastY = window.scrollY;

/* Light text over dark or deep-coloured sections, dark text elsewhere. */
const toneUnderHeader = () => {
  if (!header) return;
  const y = header.offsetHeight / 2;
  const below = document
    .elementsFromPoint(window.innerWidth / 2, y)
    .find((el) => !header.contains(el));
  const surface = below?.closest("[data-tone], .on-ink");
  const tone =
    surface instanceof HTMLElement && surface.dataset.tone
      ? surface.dataset.tone
      : surface?.matches(".on-ink")
        ? "dark"
        : "light";
  header.dataset.tone = tone;
  /* The bar takes the colour of the section below. */
  let paint = "";
  for (let el: Element | null | undefined = below; el; el = el.parentElement) {
    const color = getComputedStyle(el).backgroundColor;
    if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") {
      paint = color;
      break;
    }
  }
  header.style.setProperty("--surface", paint || "var(--bg)");
};

let toneQueued = false;
window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    if (header && Math.abs(y - lastY) > 4) {
      header.toggleAttribute("data-hidden", y > lastY && y > 240);
      lastY = y;
    }
    if (!toneQueued) {
      toneQueued = true;
      requestAnimationFrame(() => {
        toneQueued = false;
        toneUnderHeader();
      });
    }
  },
  { passive: true },
);
window.addEventListener("resize", toneUnderHeader);
toneUnderHeader();

/* ---------- Marquee: drifts on its own, speeds up and turns with the scroll ---------- */

if (!reduce) {
  for (const marquee of all("[data-marquee]")) {
    const track = marquee.querySelector<HTMLElement>("[data-marquee-track]");
    if (!track) continue;
    let x = 0;
    let direction = 1;
    let boost = 0;
    let visible = false;
    let previous = window.scrollY;
    new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(marquee);
    window.addEventListener(
      "scroll",
      () => {
        const delta = window.scrollY - previous;
        previous = window.scrollY;
        if (delta !== 0) direction = delta > 0 ? 1 : -1;
        boost = Math.min(boost + Math.abs(delta) * 0.08, 14);
      },
      { passive: true },
    );
    const frame = () => {
      if (visible) {
        const half = track.scrollWidth / 2;
        x -= (0.45 + boost) * direction;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        track.style.transform = `translate3d(${x}px,0,0)`;
        boost *= 0.92;
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
}
