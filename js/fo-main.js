{
  const links = window.FO_LINKS || {};

  // The HTML carries working links already; this keeps them in step with data/fo-links.js.
  document.querySelectorAll("[data-fo-link]").forEach((a) => {
    const url = links[a.dataset.foLink];
    if (url) a.href = url;
    else if (url === "") (a.closest("li") || a).hidden = true;
  });

  const shops = document.getElementById("fo-shops");
  const names = { appleBooks: "Buy on Apple Books", googlePlay: "Buy on Google Play" };
  for (const [key, name] of Object.entries(names)) {
    if (!links[key]) continue;
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = links[key];
    a.textContent = name;
    li.append(a);
    shops.prepend(li);
  }

  // Mobile buy bar: on once the hero button is gone, off when the buy section or footer shows.
  const bar = document.getElementById("fo-bar");
  const hero = document.getElementById("fo-hero-buy");
  const ends = [document.getElementById("buy"), document.getElementById("fo-footer")];
  if ("IntersectionObserver" in window) {
    const seen = new Map();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      bar.classList.toggle("fo-on", !seen.get(hero) && !ends.some((el) => seen.get(el)));
    });
    [hero, ...ends].forEach((el) => watch.observe(el));
  }
}
