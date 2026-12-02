/* ==========================================================
   Shared header & footer for every page.
   Edit the lab name, menu and footer here ONCE and every page updates.
   ========================================================== */
const LAB = {
  name: "Ealey Lab",
  shortName: "EL",                 // shown in the logo square until you add a logo image
  institution: "School of Nutrition<br>Toronto Metropolitan University",
  address: "TMU MaRS Biomedical Research Facility<br>MaRS Discovery District, West Tower<br>661 University Ave., Suite 1105<br>Toronto, ON M5G 1M1",
  email: "kealey@torontomu.ca",
  twitter: "",                      // e.g. "https://x.com/yourlab" (leave "" to hide)
  github: "",                       // e.g. "https://github.com/yourlab"
};

// Pages shown in the menu. News and Join Us are hidden until they have
// content: remove the "//" in front of a line to show that page again.
const NAV = [
  ["index.html", "Home"],
  ["research.html", "Research"],
  ["people.html", "People"],
  ["publications.html", "Publications"],
  // ["news.html", "News"],
  // ["join.html", "Join Us"],
  ["contact.html", "Contact"],
];

(function () {
  const current = location.pathname.split("/").pop() || "index.html";

  const links = NAV.map(([href, label]) =>
    `<li><a href="${href}"${href === current ? ' class="active"' : ""}>${label}</a></li>`
  ).join("");

  document.getElementById("site-header").outerHTML = `
    <header class="site-header">
      <div class="container">
        <a class="brand" href="index.html">
          <span class="brand-logo">${LAB.shortName}</span>
          <span>${LAB.name}</span>
        </a>
        <button class="nav-toggle" aria-label="Open menu">&#9776;</button>
        <ul class="nav-links">${links}</ul>
      </div>
    </header>`;

  const social = [
    LAB.twitter && `<a href="${LAB.twitter}">X / Twitter</a>`,
    LAB.github && `<a href="${LAB.github}">GitHub</a>`,
  ].filter(Boolean).join(" · ");

  document.getElementById("site-footer").outerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="cols">
          <div><h4>${LAB.name}</h4>${LAB.institution}</div>
          <div><h4>Address</h4>${LAB.address}</div>
          <div><h4>Contact</h4><a href="mailto:${LAB.email}">${LAB.email}</a>${social ? "<br>" + social : ""}</div>
        </div>
        <div class="copy">&copy; ${new Date().getFullYear()} ${LAB.name}. All rights reserved.</div>
      </div>
    </footer>`;

  document.querySelector(".nav-toggle").addEventListener("click", () =>
    document.querySelector(".nav-links").classList.toggle("open")
  );

  // Fade sections in as they scroll into view
  const items = document.querySelectorAll("section h2, .card, .pub, .research-block .num, .pi, .alumni li, .cta, .photo, .map");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    items.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
})();
