document.addEventListener('DOMContentLoaded', function () {
  const headerSwiper = new Swiper(".header__swiper", {
    loop: true,
    autoplay: {
      delay: 5000, 
      disableOnInteraction: false,
    },
   /* navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },*/
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    effect: "fade", 
    fadeEffect: {
      crossFade: true,
    },
    on: {
      init: function () {
        document
          .querySelectorAll(".swiper-slide-active .slide-content")
          .forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          });
      },
    },
  });

  const bannerSwiper = new Swiper('.banners-swiper', {
    navigation: {
      nextEl: ".banners-button-next",
      prevEl: ".banners-button-prev",
    },
    pagination: {
      el: ".banners-pagination",
      clickable: true,
    },
    // Default parameters
    slidesPerView: 1,
    spaceBetween: 10,
    // Responsive breakpoints
    breakpoints: {
      // when window width is >= 320px
      320: {
        slidesPerView: 1,
        spaceBetween: 8
      },
      // when window width is >= 480px
      480: {
        slidesPerView: 1,
        spaceBetween: 10
      },
      // when window width is >= 640px
      640: {
        slidesPerView: 2,
        spaceBetween: 10
      },
      // when window width is >= 980px
      980: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  })

});