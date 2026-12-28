/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = document.querySelector(".menu-btn");

const navigation = document.querySelector(".nav-links");


if (menuButton && navigation) {

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", function () {

        const open = navigation.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", open ? "true" : "false");

    });

}


/* =========================================
   CLOSE MENU AFTER CLICKING LINK
========================================= */

const navigationLinks =
    document.querySelectorAll(".nav-links a");


navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");

        if (menuButton) {

            menuButton.setAttribute("aria-expanded", "false");

        }

    });

});


/* =========================================
   SCROLL ANIMATION
========================================= */

const animatedElements =
    document.querySelectorAll(
        ".skill-card, .achievement-card, .gallery-item"
    );


const observer = canAnimate ? new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

) : null;


// A visitor who asked for less motion gets the content as it is: nothing is
// hidden and nothing slides. The same happens on a browser without
// IntersectionObserver, where the fade would never run and the cards would
// stay invisible.
const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


const canAnimate =
    !reduceMotion &&
    "IntersectionObserver" in window;


animatedElements.forEach(function (element) {

    if (!canAnimate) {

        return;

    }

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(element);

});