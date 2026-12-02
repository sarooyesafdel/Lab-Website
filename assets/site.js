/* ==========================================================
   Shared header & footer for every page.
   Edit the lab name, menu and footer here ONCE and every page updates.
   ========================================================== */
const LAB = {
  name: "[Lab Name] Lab",
  shortName: "LAB",                 // shown in the logo square until you add a logo image
  institution: "[Department], [University]",
  address: "[Building, Room]<br>[Street Address]<br>[City, Postal Code, Country]",
  email: "[lab-email@university.edu]",
  twitter: "",                      // e.g. "https://x.com/yourlab" (leave "" to hide)
  github: "",                       // e.g. "https://github.com/yourlab"
};

const NAV = [
  ["index.html", "Home"],
  ["research.html", "Research"],
  ["people.html", "People"],
  ["publications.html", "Publications"],
  ["news.html", "News"],
  ["join.html", "Join Us"],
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
})();
