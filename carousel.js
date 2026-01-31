let slides = document.querySelectorAll(".slide");
let nextBtn = document.querySelector(".next");
let prevBtn = document.querySelector(".prev");

let index = 0;
let intervalTime = 7000;
let autoPlay;

// show slide
function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

// autoplay
function startAutoPlay() {
    autoPlay = setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide(index);
    }, intervalTime);
}

// reset autoplay
function resetAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}

// next button
nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
    resetAutoPlay(); 
});

// prev button
prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
    resetAutoPlay(); 
});

// init
showSlide(index);
startAutoPlay();
