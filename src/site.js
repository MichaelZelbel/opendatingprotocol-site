// Hero parallax (three planes at different rates), pointer offset on fine pointers, and the copy button.
// Nothing here stores anything: no cookies, no local storage.
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hero = document.getElementById("top");

  if (hero) {
    var layers = {};
    hero.querySelectorAll(".layer").forEach(function (el) {
      layers[el.getAttribute("data-depth")] = el;
    });
    var far = layers.far, subject = layers.subject, near = layers.near;
    var reads = hero.querySelector(".reads");
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    var phone = window.matchMedia("(max-width: 700px)");

    // How far each plane drifts for each pixel scrolled (positive = lags behind the page).
    var RATE = { far: 0.5, subject: 0.22, near: -0.28 };
    var PTR = { far: 3, subject: 8, near: 18 };
    var px = 0, py = 0, tx = 0, ty = 0, ticking = false;

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function frame() {
      ticking = false;
      if (reduce.matches) return;
      var h = hero.offsetHeight || 1;
      var s = clamp(window.pageYOffset || 0, 0, h);
      var p = s / h; // 0 at the top, 1 when the hero has scrolled off
      var k = phone.matches ? 0.6 : 1;
      var ptr = fine.matches ? 1 : 0;
      px += (tx - px) * 0.12;
      py += (ty - py) * 0.12;
      far.style.transform = "translate3d(" + (px * PTR.far * ptr).toFixed(2) + "px," + (s * RATE.far * k + py * PTR.far * ptr).toFixed(2) + "px,0)";
      subject.style.transform = "translate3d(" + (px * PTR.subject * ptr).toFixed(2) + "px," + (s * RATE.subject * k + py * PTR.subject * ptr).toFixed(2) + "px,0)";
      near.style.transform = "translate3d(" + (px * PTR.near * ptr).toFixed(2) + "px," + (s * RATE.near * k + py * PTR.near * ptr).toFixed(2) + "px,0)";
      // Scroll payoff: the apps fade away, the card and the house stay.
      far.style.opacity = clamp(1 - p * 1.5, 0.15, 1).toFixed(3);
      near.style.opacity = clamp(1 - p * 1.8, 0, 1).toFixed(3);
      if (reads) reads.style.opacity = clamp(1 - p * 2.5, 0, 1).toFixed(3);
      if (ptr && (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002)) request();
    }
    function request() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(frame); }
    }

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    hero.addEventListener("pointermove", function (e) {
      if (!fine.matches || reduce.matches) return;
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      request();
    });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; request(); });
    reduce.addEventListener && reduce.addEventListener("change", function () {
      if (reduce.matches) { [far, subject, near, reads].forEach(function (el) { if (el) { el.style.transform = ""; el.style.opacity = ""; } }); }
      else request();
    });
    request();
  }

  // Copy button for the install command.
  document.querySelectorAll("[data-copy]").forEach(function (box) {
    var btn = box.querySelector("[data-copy-btn]");
    var code = box.querySelector("code");
    if (!btn || !code) return;
    btn.addEventListener("click", function () {
      var text = code.textContent;
      var done = function (ok) {
        btn.textContent = ok ? "Copied" : "Press Ctrl+C";
        setTimeout(function () { btn.textContent = "Copy"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { selectIt(); });
      } else { selectIt(); }
      function selectIt() {
        var range = document.createRange();
        range.selectNodeContents(code);
        var sel = window.getSelection();
        sel.removeAllRanges(); sel.addRange(range);
        done(false);
      }
    });
  });
})();
