const openMenuButton = document.querySelector("#menu-open-button");
const closeMenuButton = document.querySelector("#menu-close-button");

const setMobileMenuVisibility = (isOpen) => {
    document.body.classList.toggle("show-mobile-menu", isOpen);
    openMenuButton.setAttribute("aria-expanded", String(isOpen));
};

openMenuButton.addEventListener("click", () => setMobileMenuVisibility(true));
closeMenuButton.addEventListener("click", () => setMobileMenuVisibility(false));
document.querySelectorAll(".nav-menu .nav-link").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuVisibility(false));
});

new Swiper(".testimonials-swiper", {
    loop: true,
    spaceBetween: 24,
    slidesPerView: 1,
    grabCursor: true,
    pagination: {
        el: ".testimonials-swiper .swiper-pagination",
        clickable: true
    },
    navigation: {
        nextEl: ".testimonials-swiper .swiper-button-next",
        prevEl: ".testimonials-swiper .swiper-button-prev"
    },
    breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 30 }
    }
});




