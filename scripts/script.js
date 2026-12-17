$(document).ready(function () {
    let order = $('.order');

    $('.header-button').click(function () {
        order[0].scrollIntoView({behavior: "smooth"});
    });

    $('.main-button').click(function () {
        order[0].scrollIntoView({behavior: "smooth"});
    })

    $('.date').click(function () {
        $('.date').not(this).removeClass('date-active');
        $(this).toggleClass('date-active');
    });

    let name = $('#name');
    let phone = $('#phone');
    let checkbox = $('#agree');
    let orderInput = $('.order-input');

    let successDesc = $('.success-desc');

    $('.order-button').click(function () {
        let hasError = false;

        $('.error').hide();

        if (!name.val().trim()) {
            name.addClass('error-border').next().show();
            hasError = true;
        } else {
            name.removeClass('error-border');
        }

        if (!phone.val().trim()) {
            phone.addClass('error-border').next().show();
            hasError = true;
        } else {
            phone.removeClass('error-border');
        }

        if (!checkbox.is(':checked')) {
            $('.error-checkbox').text('Необходимо дать согласие');
            hasError = true;
        } else {
            $('.error-checkbox').text('');
        }

        if (!hasError) {
            $.ajax({
                method: "POST",
                url: "https://testologia.ru/checkout",
                data: {name: name.val(), phone: phone.val()},
            })
                .done(function (message) {
                    if (message.success) {
                        order.hide();
                        successDesc.show().css('display', 'flex');
                    } else {
                        alert('Возникла ошибка при бронировании тура, позвоните нам и забронируйте');
                        orderInput.val('');
                        checkbox.prop('checked', false);
                    }
                })
                .fail(function (err) {
                    alert('Возникла ошибка при бронировании тура, позвоните нам и забронируйте');
                });
        }
    });

    $('.success-close').click(function () {
        successDesc.hide();
        order.show();
        orderInput.val('');
        checkbox.prop('checked', false);
    });

    let menu = $('.header-menu');
    let mainBg = $('.main-bg');
    let mainOpacity = $('.main');
    let mainTitle = $('.main-title').text();

    $('.burger-menu').click(function () {
        menu.addClass('open');
        mainBg.addClass('none');
        mainOpacity.addClass('opacity');
        $('.main-title').text('В сердце Карибского моря');

    });

    $('.header-menu *').click(function () {
        menu.removeClass('open');
        mainBg.removeClass('none');
        mainOpacity.removeClass('opacity');
        $('.main-title').text(mainTitle);
    });

    $('.route-slider').slick({
        arrows: true,
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
    });

    $('.image-popup-no-margins').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        closeBtnInside: false,
        fixedContentPos: true,
        mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
        image: {
            verticalFit: true
        },
        zoom: {
            enabled: true,
            duration: 300 // don't foget to change the duration also in CSS
        }
    });

    $('.gallery-slider').slick({
        arrows: true,
        dots: true,
        infinite: false,
        speed: 300,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 720,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 470,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    });

    $('.gallery-popup').magnificPopup({
        delegate: 'a',
        type: 'image',
        tLoading: 'Loading image #%curr%...',
        mainClass: 'mfp-img-mobile',
        gallery: {
            enabled: true,
            navigateByImgClick: true,
            preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
        },
        image: {
            tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
        }
    });

    $('.reviews-slider').slick({
        arrows: true,
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 3,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1169,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 740,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });

    new WOW({
        animateClass: 'animate__animated',
    }).init();

    phone.mask("+7 (999) 999-9999");
});