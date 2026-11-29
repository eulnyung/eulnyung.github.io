const toc = document.querySelector(".research-toc");
if (toc) {
  if (matchMedia("(max-width: 55rem)").matches) toc.open = false;
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const headings = links.map(link => document.getElementById(link.hash.slice(1)));
  const activeLine = parseFloat(getComputedStyle(headings.find(Boolean) || toc).scrollMarginTop) + 2;
  let current;
  let queued = false;

  function updateCurrent() {
    queued = false;
    let active;
    headings.forEach((heading, index) => {
      if (heading && heading.getBoundingClientRect().top <= activeLine) active = links[index];
    });
    if (current !== active) {
      current?.removeAttribute("aria-current");
      active?.setAttribute("aria-current", "location");
      current = active;
    }
  }

  function scheduleUpdate() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateCurrent);
    }
  }

  addEventListener("scroll", scheduleUpdate, {passive: true});
  addEventListener("resize", scheduleUpdate);
  addEventListener("hashchange", scheduleUpdate);
  updateCurrent();
}
