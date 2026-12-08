(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = !!(connection && (connection.saveData || /2g/.test(connection.effectiveType || "")));
  var mobile = window.matchMedia("(max-width: 899px)").matches;

  /* -------------------------------------------------------
     Current year
  ------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* -------------------------------------------------------
     Mobile menu
  ------------------------------------------------------- */
  document.querySelectorAll("details.menu").forEach(function (details) {
    var summary = details.querySelector("summary");
    var panel = details.querySelector(".menu-panel");
    if (!summary || !panel) return;

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        details.open = false;
      });
    });

    document.addEventListener("click", function (event) {
      if (!details.open) return;
      if (!details.contains(event.target)) details.open = false;
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        summary.focus();
      }
    });
  });

  /* -------------------------------------------------------
     Hero video: poster-first, load only when appropriate
  ------------------------------------------------------- */
  var heroVideo = document.querySelector("[data-hero-video]");
  var motionToggle = document.querySelector("[data-motion-toggle]");

  function setToggleState(playing) {
    if (!motionToggle) return;
    motionToggle.hidden = false;
    motionToggle.setAttribute("aria-label", playing ? "Pause background video" : "Play background video");
    motionToggle.setAttribute("aria-pressed", playing ? "false" : "true");
    motionToggle.innerHTML = playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  }

  if (heroVideo) {
    var source = heroVideo.querySelector("source[data-src]");
    var shouldLoad = !reduceMotion && !saveData && !mobile && source;

    if (shouldLoad) {
      var begin = function () {
        source.src = source.getAttribute("data-src");
        heroVideo.load();
        var playPromise = heroVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            /* Autoplay can be blocked; the poster remains visible. */
          });
        }
      };

      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(begin, { timeout: 1800 });
      } else {
        window.setTimeout(begin, 900);
      }

      heroVideo.addEventListener("playing", function () {
        setToggleState(true);
      });

      heroVideo.addEventListener("pause", function () {
        setToggleState(false);
      });

      if (motionToggle) {
        motionToggle.addEventListener("click", function () {
          if (heroVideo.paused) {
            heroVideo.play().catch(function () {});
          } else {
            heroVideo.pause();
          }
        });
      }
    } else {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
      if (motionToggle) motionToggle.hidden = true;
    }
  }

  /* -------------------------------------------------------
     Reveal on scroll
  ------------------------------------------------------- */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealItems.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* -------------------------------------------------------
     Work filters
  ------------------------------------------------------- */
  var filterButtons = document.querySelectorAll("[data-filter]");
  var filterCards = document.querySelectorAll("[data-categories]");
  var filterStatus = document.querySelector("[data-filter-status]");

  if (filterButtons.length && filterCards.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");
        var shown = 0;

        filterButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", b === button ? "true" : "false");
        });

        filterCards.forEach(function (card) {
          var categories = (card.getAttribute("data-categories") || "").split(" ");
          var match = filter === "all" || categories.indexOf(filter) !== -1;
          card.hidden = !match;
          if (match) shown += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = "Showing " + shown + (shown === 1 ? " project" : " projects");
        }
      });
    });
  }

  /* -------------------------------------------------------
     Accessible project gallery
  ------------------------------------------------------- */
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var track = gallery.querySelector(".gallery-track");
    var slides = gallery.querySelectorAll(".gallery-slide");
    var prev = gallery.querySelector("[data-gallery-prev]");
    var next = gallery.querySelector("[data-gallery-next]");
    var current = gallery.querySelector("[data-gallery-current]");
    var dots = gallery.querySelectorAll("[data-gallery-dot]");
    if (!track || slides.length < 2) return;

    var active = 0;
    var ticking = false;

    function scrollToSlide(index) {
      var target = slides[index];
      if (!target) return;
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }

    function update(index) {
      active = Math.max(0, Math.min(slides.length - 1, index));
      if (current) current.textContent = String(active + 1);
      dots.forEach(function (dot, i) {
        dot.setAttribute("aria-current", i === active ? "true" : "false");
      });
    }

    function indexFromScroll() {
      var width = track.clientWidth || 1;
      return Math.round(track.scrollLeft / width);
    }

    track.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          update(indexFromScroll());
          ticking = false;
        });
      },
      { passive: true }
    );

    if (prev) {
      prev.addEventListener("click", function () {
        scrollToSlide(Math.max(0, active - 1));
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        scrollToSlide(Math.min(slides.length - 1, active + 1));
      });
    }

    dots.forEach(function (dot, index) {
      dot.addEventListener("click", function () {
        scrollToSlide(index);
      });
    });

    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollToSlide(Math.min(slides.length - 1, active + 1));
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollToSlide(Math.max(0, active - 1));
      }
    });

    window.addEventListener("resize", function () {
      scrollToSlide(active);
    });

    update(0);
  });

  /* -------------------------------------------------------
     Enquiry form → WhatsApp
  ------------------------------------------------------- */
  var enquiryForm = document.querySelector("[data-enquiry-form]");
  if (enquiryForm) {
    var status = enquiryForm.querySelector("[data-form-status]");
    var phone = "2348132021102";

    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (enquiryForm.elements.name.value || "").trim();
      var projectType = (enquiryForm.elements.project_type.value || "").trim();
      var location = (enquiryForm.elements.location.value || "").trim();
      var message = (enquiryForm.elements.message.value || "").trim();

      if (!name || !message) {
        if (status) {
          status.setAttribute("data-state", "error");
          status.textContent = "Please add your name and a short project note.";
        }
        (!name ? enquiryForm.elements.name : enquiryForm.elements.message).focus();
        return;
      }

      var lines = [
        "Hello Farsam'hay Studios,",
        "",
        "Name: " + name,
        projectType ? "Project type: " + projectType : "",
        location ? "Location: " + location : "",
        "",
        message
      ].filter(Boolean);

      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      if (status) {
        status.removeAttribute("data-state");
        status.textContent = "WhatsApp is opening with your message. If it does not open, use the direct WhatsApp button.";
      }
    });
  }
})();
