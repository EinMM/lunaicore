const header = document.querySelector(".ln-header");
const disclosure = header.querySelector(".ln-mobile");
const summary = disclosure.querySelector("summary");
const locale = header.querySelector("[data-ln-language]");
const alternate = new URL(locale.href);
const tokens = new Map(header.dataset.lnAnchors.split(" ").filter(Boolean).map(pair => pair.split(":")));

function updateLocation() {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
  const equivalent = tokens.get(id);
  alternate.hash = equivalent ? encodeURIComponent(equivalent) : "";
  locale.href = alternate.href;
  for (const link of header.querySelectorAll('[data-ln-id="about"]')) {
    const target = new URL(link.href);
    if (target.pathname === location.pathname && target.hash === location.hash) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
updateLocation();
addEventListener("hashchange", updateLocation);

header.addEventListener("keydown", event => {
  if (event.key === "Escape" && disclosure.open) {
    event.preventDefault();
    disclosure.open = false;
    summary.focus();
  }
});
header.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const target = new URL(link.href);
  if (target.origin !== location.origin || target.pathname !== location.pathname || !target.hash) return;
  const destination = document.getElementById(decodeURIComponent(target.hash.slice(1)));
  if (!destination) return;
  disclosure.open = false;
  if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
  destination.focus({preventScroll: true});
});
// The existing Start drawer owns focus when its section trigger opens it.
document.getElementById("menuButton")?.addEventListener("click", () => {
  disclosure.open = false;
});
new ResizeObserver(() => {
  if (!summary.getClientRects().length) disclosure.open = false;
}).observe(header);
