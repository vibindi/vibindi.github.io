(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Prompt typing -> "thinking" spinner -> reveal content ----
  // Full text is already in the HTML, so the page reads fine without JS.
  var target = document.querySelector("[data-typed]");
  var reveal = document.querySelector(".reveal");
  var thinking = document.querySelector(".thinking");

  function showContent() {
    if (thinking) thinking.hidden = true;
    if (reveal) reveal.classList.add("show");
  }

  function think(done) {
    if (!thinking) return done();
    var frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
    var spin = thinking.querySelector(".spin");
    var f = 0;
    thinking.hidden = false;
    var timer = setInterval(function () {
      if (spin) spin.textContent = frames[f++ % frames.length];
    }, 80);
    setTimeout(function () {
      clearInterval(timer);
      done();
    }, 700);
  }

  if (target && !reduceMotion) {
    var text = target.getAttribute("data-typed");
    target.textContent = "";
    var i = 0;
    (function tick() {
      if (i < text.length) {
        target.textContent += text.charAt(i++);
        setTimeout(tick, 45 + Math.random() * 40);
      } else {
        think(showContent);
      }
    })();
  } else {
    showContent();
  }

  // ---- Theme toggle (green -> amber -> orange -> purple -> blue -> red), remembered across pages ----
  var themes = ["green", "amber", "orange", "purple", "blue", "red"];
  var btn = document.querySelector(".theme-btn");

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "green";
  }

  function applyTheme(name) {
    if (name === "green") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", name);
    if (btn) btn.textContent = "theme: " + name;
    try { localStorage.setItem("theme", name); } catch (e) {}
  }

  if (btn) {
    btn.textContent = "theme: " + currentTheme();
    btn.addEventListener("click", function () {
      var next = themes[(themes.indexOf(currentTheme()) + 1) % themes.length];
      applyTheme(next);
    });
  }

  // ---- Keyboard shortcuts: press 1, 2, 3... to jump to that menu entry ----
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    var links = document.querySelectorAll(".menu a");
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= links.length) links[n - 1].click();
  });
})();
