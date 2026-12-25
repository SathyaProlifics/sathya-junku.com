(function () {
  var site = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, text, cls) {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function link(text, url, cls) {
    var a = el("a", text, cls);
    a.href = url;
    if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  function chips(items) {
    var ul = el("ul", "", "chips");
    items.forEach(function (t) { ul.appendChild(el("li", t)); });
    return ul;
  }

  site.projects.forEach(function (p, i) {
    var card = el("article", "", "card");
    card.id = "project-" + i;
    card.append(el("h3", p.title), el("p", p.description), chips(p.tags));
    if (p.link) card.appendChild(link("View →", p.link, "more"));
    $("project-list").appendChild(card);
    $("project-menu").appendChild(link(p.title, p.link || "#project-" + i));
  });
  site.skills.forEach(function (s) {
    var card = el("article", "", "card");
    card.append(el("h3", s.group), chips(s.items));
    $("skill-list").appendChild(card);
  });
  site.about.forEach(function (t) { $("about-text").appendChild(el("p", t)); });
  site.experience.forEach(function (x) {
    var li = el("li");
    li.append(el("span", x.when, "when"), el("strong", x.what), el("span", x.role));
    $("timeline").appendChild(li);
  });
  site.contact.filter(function (c) { return c.url; }).forEach(function (c, i) {
    $("contact-links").appendChild(link(c.label, c.url, i ? "btn" : "btn primary"));
  });
  $("year").textContent = new Date().getFullYear();

  // Mobile menu
  var burger = document.querySelector(".burger"), menu = $("menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });

  // Highlight the section in view
  var navLinks = menu.querySelectorAll(":scope > a, .dropdown > a");
  function spy() {
    var current = "home";
    document.querySelectorAll("main section").forEach(function (s) {
      if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = "contact";
    navLinks.forEach(function (a) { a.classList.toggle("active", a.hash === "#" + current); });
  }
  window.addEventListener("scroll", spy, { passive: true });
  spy();

  // Typing effect
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var typed = $("typed"), name = typed.textContent, n = 0;
    typed.textContent = "";
    (function type() {
      typed.textContent = name.slice(0, ++n);
      if (n < name.length) setTimeout(type, 90);
    })();
  }
})();
