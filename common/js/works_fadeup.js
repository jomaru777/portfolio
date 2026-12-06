$(function () {
    $(window).scroll(function(){
      var windowHeight = $(window).height(),
      scrollY = $(window).scrollTop();
      $('.scroll_fadein').each(function(){
        var thisPosition = $(this).offset().top;
        if(scrollY > thisPosition - windowHeight){
          $(this).addClass('fadein_animation_start');
        }
      });
    });
  });