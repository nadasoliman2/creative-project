$(document).ready(function () {
  // FAQ Toggle
  $(".faq-question").each(function (i) {
    $(this).on("click", function () {
      $(this).toggleClass("active");
      $(".ques").eq(i).removeClass("none");

      const $answer = $(this).next();
      if ($answer.css("max-height") !== "0px" && $answer.css("max-height") !== "none") {
        $answer.css({
          "max-height": "",
          "padding": "0 15px"
        });
      } else {
        $answer.css({
          "max-height": $answer.prop("scrollHeight") + "px",
          "padding": "10px 15px"
        });
      }
    });
  });

  // Navbar Toggle
  $("#menu-toggle").on("click", function () {
    $("#nav-links").toggleClass("show");
  });

  // Scroll To Top Button
  const $scrollTopBtn = $("#scrollTopBtn");

  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 200) {
      $scrollTopBtn.show();
    } else {
      $scrollTopBtn.hide();
    }
  });

  $scrollTopBtn.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, "smooth");
  });

  // Slider
  let currentIndex = 0;
  const $slides = $(".slide");
  const totalSlides = $slides.length;

  function updateSlider() {
    $(".slider").css("transform", `translateX(-${currentIndex * 100}%)`);
  }

  $(".next").on("click", function () {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
  });

  $(".prev").on("click", function () {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  });


$(".service-item").each(function () {
  const $item = $(this);               // الكارت نفسه
  const $circle = $item.find(".circle"); // الدائرة اللي جواه

  function togglePrice() {
    const $text = $item.find(".service-text");

    if ($text.data("original")) {
      // يرجع الاسم الأصلي
      $text.text($text.data("original"));
      $text.removeData("original");

      // غير لون الدائرة لما يرجع الاسم
      $circle.css("background-color", "#fff");
    } else {
      // يخزن الاسم الأصلي ويعرض السعر
      $text.data("original", $text.text());
      $text.text($item.data("price"));

      // غير لون الدائرة لما يجيب السعر
      $circle.css("background-color", "#d4a94a");
    }
  }

  // desktop + mobile (click لوحده يكفي)
  $item.on("click", togglePrice);
});




});
