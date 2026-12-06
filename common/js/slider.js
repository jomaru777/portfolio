// 自動＆手動スライダー/////////////////////////////////////////////
var windowWidth = $(window).width();
var windowSm = 768;
if (windowWidth <= windowSm) {
  $(".work-list-content").slick({
    autoplay: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: '<div class="slick-prev"></div>',
    nextArrow: '<div class="slick-next"></div>',
    dots: true
  });
} else {
  $('.work-list-content').slick({
    arrows: false,
    dots: false,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 7000,
    infinite: true,
    pauseOnHover: true,
    pauseOnFocus: false,
    cssEase: 'linear',
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    variableWidth: true
  })
}


// 手動スライダー
$(".list-slider").slick({
  autoplay: false,
  infinite: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  prevArrow: '<div class="slick-prev"></div>',
  nextArrow: '<div class="slick-next"></div>',
  dots: true,
  arrows: true
});



