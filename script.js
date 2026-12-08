
// Welcome message
console.log("Welcome to my web development portfolio!");

// Contact button interaction
const contactButton = document.querySelector(
    '#contact .btn'
);

if (contactButton) {
    contactButton.addEventListener('click', function() {
        console.log("Thank you for your interest!");
    });
}

// Smooth navigation
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigation: " + this.textContent);
    });
});
