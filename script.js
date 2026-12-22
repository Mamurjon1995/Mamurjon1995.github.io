// Rejimni CSS almashtiradi (style.css: :root:has(#dark:checked)).
// Bu yerda faqat tanlov eslab qolinadi. Birinchi kirishda tungi rejim ochiladi.
const dark = document.querySelector("#dark");
try {
  const saved = localStorage.getItem("rejim");
  if (saved) dark.checked = saved === "tungi";
} catch {}

dark.addEventListener("change", () => {
  try { localStorage.setItem("rejim", dark.checked ? "tungi" : "kungi"); } catch {}
});

// Ko‘rinib turgan bo‘limni menyuda sariq rangda belgilash
document.addEventListener("DOMContentLoaded", () => {
  const links = [...document.querySelectorAll(".menu a:not([hidden])")];
  const update = () => {
    let current = links[0];
    for (const link of links.slice(1)) {
      const section = document.querySelector(link.hash);
      if (section.getBoundingClientRect().top < innerHeight / 3) current = link;
    }
    // Sahifa oxirida: bosilgan bo‘lim ko‘rinib tursa o‘sha, aks holda oxirgisi (Aloqa)
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      current = links.find((link) => link.hash === location.hash
        && document.querySelector(link.hash).getBoundingClientRect().top >= 0) || links.at(-1);
    }
    for (const link of links) link.toggleAttribute("aria-current", link === current);
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("hashchange", update);
  update();
});
