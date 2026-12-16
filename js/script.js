//WINDOW SCROLL
$(window).scroll(function () {
  if ($(this).scrollTop() > 100) {
    $(".scrollup").fadeIn();
    $(".header").addClass("fixed1");
  } else {
    $(".scrollup").fadeOut();
    $(".header").removeClass("fixed1");
  }
});
$(".scrollup").click(function () {
  $("html, body").animate({ scrollTop: 0 }, 500);
  return false;
});
$("#marquee-horizontal").marquee({
  direction: "horizontal",
  delay: 0,
  timing: 30,
});
jQuery(document).ready(function ($) {
  $("#menu").accordion();
});
$(document).ready(function () {
  $(".counter").counterUp({
    delay: 5,
    time: 2000,
  });
  $(".sidemenu").click(function () {
    $(".cart_open").fadeIn("1000");
    $(".cart_bx1").css("right", "0px");
    $(".cartbg1").show();
    $(".menu1").addClass("disnone");
  });

  $(".cartbg1").click(function () {
    $(".cart_open").fadeOut("2000");
    $(".cartbg1").hide();
    $(".cart_bx1").css("right", "-100%");
    $(".menu1").removeClass("disnone");
  });

  $(".closebtn").click(function () {
    $(".cart_open").fadeOut("2000");
    $(".cartbg1").hide();
    $(".cart_bx1").css("right", "-100%");
    $(".menu1").removeClass("disnone");
  });

  //POPUP
  const btn = document.querySelector(".fixedbtnpop");
  const popup = document.querySelector(".popup");
  const popupcont = document.querySelector(".popup__content");
  const popclose = document.querySelector(".popup__close");
  const popclose1 = document.querySelector(".popup__close-abs");

  $(".fixedbtnpop").click(function () {
    if (popup.classList.contains("hidden")) {
      popup.classList.remove("hidden");
      popupcont.classList.add("popup__visible");
    } else {
      popup.classList.add("hidden");
      popupcont.classList.remove("popup__visible");
    }
  });
  $(".popup__close").click(function () {
    popup.classList.add("hidden");
    popupcont.classList.remove("popup__visible");
  });
  $(".popup__close-abs").click(function () {
    popup.classList.add("hidden");
    popupcont.classList.remove("popup__visible");
  });
});

var swiper = new Swiper(".mySwiper1", {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  speed: 1000,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  autoplay: {
    delay: 6000,
    // disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  // Responsive breakpoints
  breakpoints: {
    // when window width is >= 600px
    600: {
      slidesPerView: 1,
      spaceBetween: 0,
    },
    // when window width is >= 980px
    980: {
      slidesPerView: 1,
      spaceBetween: 0,
    },
    // when window width is >= 1200px
    1200: {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
    },
  },
});

var swiper = new Swiper(".mySwiper2", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  speed: 1000,
  centeredSlides: false,
  pagination: {
    el: ".swiper-pagination1",
    clickable: true,
  },
  autoplay: {
    delay: 6000,
    // disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next1",
    prevEl: ".swiper-button-prev1",
  },
  // Responsive breakpoints
  breakpoints: {
    // when window width is >= 600px
    600: {
      slidesPerView: 1,
      spaceBetween: 10,
      centeredSlides: false,
    },
    // when window width is >= 980px
    980: {
      slidesPerView: 2,
      spaceBetween: 20,
      centeredSlides: false,
    },
    // when window width is >= 1200px
    1200: {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      centeredSlides: false,
    },
  },
});
var swiper = new Swiper(".mySwiper3", {
  slidesPerView: 3,
  spaceBetween: 10,
  loop: true,
  speed: 1000,
  centeredSlides: false,
  pagination: {
    el: ".swiper-pagination2",
    clickable: true,
  },
  autoplay: {
    delay: 6000,
    // disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next2",
    prevEl: ".swiper-button-prev2",
  },
  // Responsive breakpoints
  breakpoints: {
    // when window width is >= 600px
    600: {
      slidesPerView: 1,
      spaceBetween: 10,
      centeredSlides: false,
    },
    // when window width is >= 980px
    980: {
      slidesPerView: 2,
      spaceBetween: 20,
      centeredSlides: false,
    },
    // when window width is >= 1200px
    1200: {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      centeredSlides: false,
    },
  },
});
var swiper = new Swiper(".mySwiper4", {
  slidesPerView: 1,
  spaceBetween: 10,
  loop: true,
  speed: 1000,
  centeredSlides: false,
  pagination: {
    el: ".swiper-pagination3",
    clickable: true,
  },
  autoplay: {
    delay: 6000,
    // disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next3",
    prevEl: ".swiper-button-prev3",
  },
  // Responsive breakpoints
  breakpoints: {
    // when window width is >= 600px
    600: {
      slidesPerView: 1,
      spaceBetween: 10,
      centeredSlides: false,
    },
    // when window width is >= 980px
    980: {
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: false,
    },
    // when window width is >= 1200px
    1200: {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      centeredSlides: false,
    },
  },
});

$(".awards").owlCarousel({
  loop: true,
  margin: 0,
  responsiveClass: true,
  autoplay: true,
  center: true,
  autoplayTimeout: 5000,

  responsive: {
    0: {
      items: 1,
      nav: false,
      loop: true,
    },
    600: {
      items: 3,
      nav: true,
      loop: true,
    },
    1000: {
      items: 3,
      nav: true,
      loop: true,
    },
  },
});

$(function () {
  var $item = $(".stickyNav li");

  $item.on("click", "a", function (event) {
    var $section = $($(this).attr("href"));
    var sectionTop = $section.offset().top - 180;

    $("html, body").stop().animate({ scrollTop: sectionTop }, 500);

    event.preventDefault();
  });

  $(window).scroll(function () {
    var scrollTop = $(this).scrollTop();

    $item.each(function () {
      var $section = $($(this).find("a").attr("href"));
      var sectionTop = $section.offset().top - 160;
      var sectionHeight = $section.height();

      if (sectionTop <= scrollTop && sectionTop + sectionHeight > scrollTop) {
        $(this).addClass("active");
        $(this).siblings().removeClass("active");
      }
    });
  });
});
