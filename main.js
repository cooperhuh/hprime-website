/* ==========================================================================
   H-Prime — shared behavior
   Vanilla JS, no dependencies. Linked by index.html and product.html.
   ========================================================================== */
(function () {
  "use strict";

  /* Sticky nav border on scroll (preserved from original site) */
  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 8) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Mobile nav toggle (accessible disclosure) */
  var toggle = document.getElementById("navToggle");
  if (nav && toggle) {
    var closeMenu = function () {
      nav.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close the menu after following an in-page link or navigating away.
    var navLinks = document.getElementById("navLinks");
    if (navLinks) {
      navLinks.addEventListener("click", function (e) {
        if (e.target.tagName === "A") closeMenu();
      });
    }
    // Close on Escape for keyboard users.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* Reveal on scroll (preserved from original site) */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* Waitlist capture.
     NOTE: this is a static site with no backend. Until a real form endpoint is
     wired up (see TODO below), submitting falls back to a pre-filled email so
     signups still reach us. Replace the fallback with a POST to your chosen
     form handler (e.g. a Formspree/Vercel Forms endpoint) when ready.
     TODO(backend): set form `action` + method to a real endpoint and remove the
     mailto fallback. */
  document.querySelectorAll("form.waitlist-form").forEach(function (form) {
    var msg = form.querySelector(".form-msg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var email = input ? input.value.trim() : "";
      if (!email) return; // native validation handles the empty/invalid case
      var to = form.getAttribute("data-fallback-email") || "waitlist@h-prime.ai";
      var subject = encodeURIComponent("H-Prime waitlist signup");
      var body = encodeURIComponent("Please add me to the H-Prime waitlist.\n\nEmail: " + email);
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      if (msg) msg.textContent = "Opening your email app to confirm your spot…";
    });
  });
})();
