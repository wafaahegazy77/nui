// intialization plugins
$(document).ready(function () {

    //animation icon toggler of navbar
    $(`.navbar-toggler`).click(function() {
        $(`.navbar-toggler`).toggleClass(`active`);
    });

    //Wow intit
    wow = new WOW({
        boxClass: 'wow',
        animateClass: 'animated',
        offset: 200,
        mobile: true,
        live: false
    });
    wow.init();

    //fancybox
    $("[data-fancybox]").fancybox({
        selector: '[data-fancybox="images"]',
        // loop: true
    });

    //  loader 
    // $(window).on("load", function() {
    //     $("#preloader").addClass("isdone");
    // });


});

// Swiper
$(document).ready(function () {

    //////////////////// header_swiper  ////////////////////
    var swiper = new Swiper('.header .header_swiper ', {
        loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        effect: 'fade' ,
        // autoplay: {
        //     delay: 2500,
        // },

        navigation: {
            nextEl: '.header .swiper-button-next',
            prevEl: '.header .swiper-button-prev',
        },
        pagination: {
            el: '.header .swiper-pagination',
            clickable: true
        },
    });

    //////////////////// news_swiper  ////////////////////
    var swiper = new Swiper('.blog_sec .news_swiper', {
        // loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        // autoplay: {
        //     delay: 2500,
        // },
        navigation: {
            nextEl: '.blog_sec .swiper-button-next',
            prevEl: '.blog_sec .swiper-button-prev',
        },
        pagination: {
            el: '.blog_sec .swiper-pagination',
            clickable: true
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 60,
            },
        }
    });

    //////////////////// partner_swiper  ////////////////////
    var swiper = new Swiper('.partners_sec .partner_swiper', {
        // loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        autoplay: {
            delay: 2000,
        },
        navigation: {
            nextEl: '.partners_sec .swiper-button-next',
            prevEl: '.partners_sec .swiper-button-prev',
        },
        pagination: {
            el: '.partners_sec .swiper-pagination',
            clickable: true
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 20,
            },
        }
    });

    //////////////////// historical_swiper  ////////////////////
    var swiper = new Swiper('.historical_box .historical_swiper', {
        // loop: true,
        speed: 900,
        slidesPerView: 1,
        spaceBetween: 15,
        // autoplay: {
        //     delay: 2500,
        // },
        navigation: {
            nextEl: '.historical_box .swiper-button-next',
            prevEl: '.historical_box .swiper-button-prev',
        },
        pagination: {
            el: '.historical_box .swiper-pagination',
            clickable: true
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 0,
            },
        }
    });

    //////////////////// Swiper  ////////////////////
    // var swiper = new Swiper(' .swiper-container', {
    //     // loop: true,
    //     speed: 900,
    //     slidesPerView: 1,
    //     spaceBetween: 15,
    //     // autoplay: {
    //     //     delay: 2500,
    //     // },
    //     //In Tabs
    //     // observer: true,
    //     // observeParents: true,
    //     navigation: {
    //         nextEl: '.swiper-button-next',
    //         prevEl: '.swiper-button-prev',
    //     },
    //     pagination: {
    //         el: '.swiper-pagination',
    //         clickable: true
    //     },
    //     breakpoints: {
    //         640: {
    //             slidesPerView: 2,
    //             spaceBetween: 20,
    //         },
    //         768: {
    //             slidesPerView: 3,
    //             spaceBetween: 20,
    //         },
    //         1024: {
    //             slidesPerView: 5,
    //             spaceBetween: 20,
    //             // Prevent swiper in lg screens
    //             // allowTouchMove: false,
    //             // preventClicks: false
    //         },
    //     }
    // });

});



// countUp 
$('.counter').countUp({
    delay: 10,
    time: 2000
});

// strategic division cards 
$(document).on("mouseenter", ".strategic_division .strategic_box", function () {
    $(this)
        .closest(".strategic_division")
        .find(".strategic_box")
        .removeClass("active");

    $(this).addClass("active");
});


// // key_projects_pg2 cards
// $(document).on("mouseenter", ".key_projects_pg2 .item .cards_wrapper .box", function () {
//     $(this)
//         .closest(".cards_wrapper")
//         .find(".box")
//         .removeClass("active");

//     $(this).addClass("active");
// });

// document.addEventListener("DOMContentLoaded", function () {
//     if (window.innerWidth <= 991) {

//         document.querySelectorAll(".has_dropdown > .nav-link").forEach(function (link) {

//             link.addEventListener("click", function (e) {
//                 e.preventDefault();

//                 let parent = this.parentElement;

//                 document.querySelectorAll(".has_dropdown").forEach(function (item) {
//                     if (item !== parent) item.classList.remove("active");
//                 });

//                 parent.classList.toggle("active");
//             });
//         });
//     }
// });

// document.querySelectorAll('.blog_sec .card-body .title').forEach(title => {
//     const maxLength = 50; 
//     let text = title.textContent;
//     if(text.length > maxLength) {
//         title.textContent = text.slice(0, maxLength) + '...';
//     }
// });