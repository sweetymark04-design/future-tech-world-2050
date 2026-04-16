// Get DOM elements
const exploreBtn = document.getElementById('exploreBtn');
const infoModal = document.getElementById('infoModal');
const closeBtn = document.querySelector('.close-btn');

// 1. Show Modal on Button Click
exploreBtn.addEventListener('click', () => {
    infoModal.style.display = 'block';
});

// 2. Close Modal on 'X' Click
closeBtn.addEventListener('click', () => {
    infoModal.style.display = 'none';
});

// 3. Close Modal if user clicks anywhere outside the box
window.addEventListener('click', (event) => {
    if (event.target == infoModal) {
        infoModal.style.display = 'none';
    }
});

// Extra: Smooth Scroll console log (Optional/Clean)
console.log("Future Tech 2050 Website Loaded Successfully.");
// Fade-in animation (added)
const elements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});