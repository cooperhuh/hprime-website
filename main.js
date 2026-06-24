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

  /* ----------------------------------------------------------------------
     Form submission — waitlist + institutional enquiry.

     This is a static site with no server of its own. Submissions are handled
     by an external form service (e.g. Formspree or Vercel Forms).

     >>> PASTE YOUR FORM ENDPOINT URL(S) BELOW WHEN THE SERVICE IS SET UP <<<
     Replace the placeholder string(s) with the POST URL the service gives you
     (for example "https://formspree.io/f/abcdwxyz"). You may point both at the
     same endpoint, or keep them separate. Until a real URL is set, the forms
     show a graceful confirmation and make NO network call and NO email attempt.
     ---------------------------------------------------------------------- */
  var FORM_ENDPOINT = "REPLACE_WITH_FORM_ENDPOINT"; // waitlist signups
  var INSTITUTIONS_ENDPOINT = "REPLACE_WITH_FORM_ENDPOINT"; // institutional enquiries

  function endpointReady(url) {
    return typeof url === "string" && url.indexOf("REPLACE_WITH_") === -1 && url.indexOf("http") === 0;
  }

  function statusEl(form) {
    // The status line lives next to the form, inside the same container/panel.
    return form.parentNode ? form.parentNode.querySelector(".form-msg") : null;
  }

  function setMessage(form, text, isError) {
    var msg = statusEl(form);
    if (!msg) return;
    msg.textContent = text;
    msg.classList.toggle("form-msg--error", !!isError);
    msg.classList.toggle("form-msg--success", !isError);
  }

  function showConfirmation(form) {
    form.hidden = true;
    setMessage(form, form.getAttribute("data-success") || "Thanks — we'll be in touch.", false);
  }

  function wireForm(selector, endpoint) {
    document.querySelectorAll(selector).forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        // Native validation (required / type=email) gates submission for a11y.
        if (typeof form.checkValidity === "function" && !form.checkValidity()) {
          if (typeof form.reportValidity === "function") form.reportValidity();
          return;
        }
        if (!endpointReady(endpoint)) {
          // No endpoint wired yet: confirm gracefully. No network call, no email.
          showConfirmation(form);
          return;
        }
        var submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        setMessage(form, "Sending…", false);
        fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        })
          .then(function (res) {
            if (res.ok) {
              showConfirmation(form);
            } else {
              if (submitBtn) submitBtn.disabled = false;
              setMessage(form, "Something went wrong. Please try again.", true);
            }
          })
          .catch(function () {
            if (submitBtn) submitBtn.disabled = false;
            setMessage(form, "Network error. Please try again.", true);
          });
      });
    });
  }

  wireForm("form.waitlist-form", FORM_ENDPOINT);
  wireForm("form.institution-form", INSTITUTIONS_ENDPOINT);
})();
