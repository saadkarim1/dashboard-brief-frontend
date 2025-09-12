const notifications = document.getElementById("notifications");
const total = notifications.children.length;
let index = 0;

function updateCarousel() {
	notifications.style.transform = `translateX(-${index * 20}rem)`; // 80 (w-80) = 20rem
}

function nextSlide() {
	index = (index + 1) % total;
	updateCarousel();
}

function goToSlide(i) {
	index = i;
	updateCarousel();
}

setInterval(nextSlide, 3000);
