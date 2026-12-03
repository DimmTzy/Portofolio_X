(function ($) {
  "use strict";

  var $window = $(window);
  var $document = $(document);
  var $navbar = $(".navbar");
  var $navLinks = $(".navbar-nav .nav-link");
  var $sections = $("main section[id^='section_']");

  function getScrollOffset() {
    return ($navbar.outerHeight() || 0) + 10;
  }

  /* -----------------------------------------
     Preloader
  ----------------------------------------- */
  var preloaderHidden = false;

  function hidePreloader() {
    if (preloaderHidden) {
      return;
    }

    preloaderHidden = true;
    $(".preloader").fadeOut(500, function () {
      $(this).remove();
    });
  }

  $window.on("load", hidePreloader);
  window.setTimeout(hidePreloader, 2500);

  /* -----------------------------------------
     Smooth scroll
  ----------------------------------------- */
  $(".click-scroll, .custom-link").on("click", function (event) {
    var target = $(this).attr("href");

    if (!target || target.charAt(0) !== "#") {
      return;
    }

    var $target = $(target);

    if (!$target.length) {
      return;
    }

    event.preventDefault();

    $("html, body")
      .stop(true)
      .animate({ scrollTop: $target.offset().top - getScrollOffset() }, 400);

    var $collapse = $(".navbar-collapse");

    if ($collapse.hasClass("show")) {
      $collapse.collapse("hide");
    }
  });

  /* -----------------------------------------
     Active navigation link
  ----------------------------------------- */
  function updateActiveLink() {
    var scrollPosition = $document.scrollTop() + getScrollOffset() + 1;
    var activeId = $sections.first().attr("id");

    $sections.each(function () {
      if ($(this).offset().top <= scrollPosition) {
        activeId = this.id;
      }
    });

    $navLinks.removeClass("active").removeClass("inactive");

    $navLinks.filter('[href="#' + activeId + '"]').addClass("active");
  }

  $window.on("scroll", updateActiveLink);
  updateActiveLink();

  /* -----------------------------------------
     Project image popup
  ----------------------------------------- */
  $(".popup-image").magnificPopup({
    type: "image",
    removalDelay: 300,
    mainClass: "mfp-with-zoom",
    gallery: {
      enabled: true
    },
    zoom: {
      enabled: true,
      duration: 300,
      easing: "ease-in-out",
      opener: function (openerElement) {
        return openerElement.is("img")
          ? openerElement
          : openerElement.find("img");
      }
    }
  });

  /* -----------------------------------------
     Contact form (demo)
  ----------------------------------------- */
  $(".contact-form").on("submit", function (event) {
    event.preventDefault();
    window.alert("Pesan telah terkirim");
    this.reset();
  });
})(window.jQuery);
