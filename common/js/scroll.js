

function ScrollTimelineAnime() {
    $('.background-content li,.for-scroll1').each(function () {
        var elemPos = $(this).offset().top;
        var scroll = $(window).scrollTop();
        var windowHeight = $(window).height();
        var startPoint = 400;
        if (scroll >= elemPos - windowHeight - startPoint) {
            var H = $(this).outerHeight(true)
            var percent = (scroll + startPoint - elemPos) / (H / 1) * 100;

            if (percent > 100) {
                percent = 100;
            }

            $(this).children('.scroll').css({
                height: percent + "%",
            });
        }
    });
}

$(window).on('scroll', function () {
    ScrollTimelineAnime();
});

$(window).on('load', function () {
    ScrollTimelineAnime();
});


