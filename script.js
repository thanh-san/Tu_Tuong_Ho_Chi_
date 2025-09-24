// Init animations
document.addEventListener("DOMContentLoaded", function () {
  if (window.AOS) {
    AOS.init({
      duration: 650,
      offset: 80,
      once: true,
      easing: "ease-out-quart",
    });
  }

  // Hero slideshow
  (function initSlideshow() {
    var container = document.querySelector(".hero-slideshow");
    if (!container) return;
    var slides = Array.prototype.slice.call(
      container.querySelectorAll(".slide")
    );
    var dots = Array.prototype.slice.call(
      document.querySelectorAll(".nav-dot")
    );
    var current = 0;
    var intervalMs = 5000;
    var autoTimer;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle("active", i === current);
      });
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === current);
      });
    }

    function start() {
      stop();
      autoTimer = setInterval(function () {
        goTo(current + 1);
      }, intervalMs);
    }
    function stop() {
      if (autoTimer) clearInterval(autoTimer);
    }

    // Dots click
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        goTo(i);
        start();
      });
    });

    // Swipe support
    var startX = 0,
      deltaX = 0,
      active = false;
    container.addEventListener("pointerdown", function (e) {
      active = true;
      startX = e.clientX;
      stop();
    });
    window.addEventListener("pointerup", function (e) {
      if (!active) return;
      active = false;
      deltaX = e.clientX - startX;
      if (Math.abs(deltaX) > 40) {
        goTo(current + (deltaX < 0 ? 1 : -1));
      }
      start();
    });
    container.addEventListener("pointercancel", function () {
      active = false;
      start();
    });

    goTo(0);
    start();
  })();

  // Mobile nav toggle
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", (!expanded).toString());
      navMenu.classList.toggle("show");
    });

    // Close menu on link click (mobile)
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("show");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // Dynamic year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
});
