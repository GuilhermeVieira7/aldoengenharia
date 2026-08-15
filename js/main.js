(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("siteHeader");
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    lastY = y;
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = open ? "hidden" : "";
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* ---------- Before / After compare slider ---------- */
  var slider = document.getElementById("compareSlider");
  var afterWrap = document.getElementById("compareAfterWrap");
  var handle = document.getElementById("compareHandle");

  function setCompare(pct) {
    pct = Math.max(0, Math.min(100, pct));
    afterWrap.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
    handle.style.left = pct + "%";
    handle.setAttribute("aria-valuenow", Math.round(pct));
  }

  function pctFromClientX(clientX) {
    var rect = slider.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  var dragging = false;
  slider.addEventListener("pointerdown", function (e) {
    dragging = true;
    setCompare(pctFromClientX(e.clientX));
  });
  window.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    setCompare(pctFromClientX(e.clientX));
  });
  window.addEventListener("pointerup", function () { dragging = false; });

  handle.addEventListener("keydown", function (e) {
    var current = parseFloat(handle.style.left) || 50;
    if (e.key === "ArrowLeft") { setCompare(current - 4); e.preventDefault(); }
    if (e.key === "ArrowRight") { setCompare(current + 4); e.preventDefault(); }
  });

  setCompare(50);

  /* ---------- GSAP reveal animations ---------- */
  document.documentElement.classList.add("js-ready");

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
      gsap.utils.toArray("[data-reveal]").forEach(function (el, i) {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: (i % 4) * 0.05,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });

      gsap.utils.toArray("[data-reveal-img]").forEach(function (el) {
        var img = el.tagName === "IMG" ? el : el.querySelector("img");
        var tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", once: true }
        });
        tl.to(el, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 0);
        if (img) tl.to(img, { scale: 1, duration: 1.3, ease: "power3.out" }, 0);
      });

      /* subtle parallax on hero image */
      var heroImg = document.querySelector(".hero-img");
      if (heroImg && window.innerWidth > 860) {
        gsap.to(heroImg, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
        });
      }
    } else {
      document.querySelectorAll("[data-reveal], [data-reveal-img]").forEach(function (el) {
        el.style.opacity = 1;
        el.style.transform = "none";
      });
    }
  } else {
    document.querySelectorAll("[data-reveal], [data-reveal-img]").forEach(function (el) {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
  }
})();
