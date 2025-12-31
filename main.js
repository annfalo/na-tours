window.addEventListener("scroll", () => {
    const gnavWrapper = document.querySelector(".gnav-wrapper");
    if (window.scrollY > 560) {
        gnavWrapper.classList.add("visible");
    } else {
        gnavWrapper.classList.remove("visible");
    }
});
