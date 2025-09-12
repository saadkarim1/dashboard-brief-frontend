import { currentUser, fetchUserData, fetchAllRendezVousByUserId } from "./utils.js";

// GET NOTIFICATIONS DATA
const notifications = document.getElementById("notifications");
let total;
function addNotifToCarousel(notifs) {
	notifs.forEach((element) => {
		notifications.innerHTML += `<div class="bg-white min-w-[97%] m-4 rounded-lg p-4">
								<div>
									<div class="flex items-center space-x-1">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											height="24px"
											viewBox="0 -960 960 960"
											width="24px"
											fill="#4b5563"
										>
											<path
												d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"
											/>
										</svg>
										<h3 class="text-slate-700 text-[16px] lg:text-[18px]">
											${element.title}
                                            </h3>
                                            </div>
                                            <p class="ml-7 text-[12px] lg:text-[15px] text-slate-600">
											${element.description}
									</p>
								</div>
							</div>`;
	});
}
async function getAllNotif() {
	try {
		const response = await fetch("http://localhost:3000/notifications");
		if (!response.ok) throw new Error("HTTPRequest Error: " + response.ok);
		const data = await response.json();
		addNotifToCarousel(data);
		total = notifications.children.length;
	} catch (error) {
		console.error(error);
	}
}
getAllNotif();
// GET NOTIFICATIONS DATA
// CAROUSEL LOGIC
let index = 0;

function updateCarousel() {
	notifications.style.transform = `translateX(-${index * 74.8}rem)`;
}

function nextSlide() {
	index = (index + 1) % total;
	// console.log(index);
	updateCarousel();
}

function goToSlide(i) {
	index = i;
	updateCarousel();
}

setInterval(nextSlide, 5000);
// CAROUSEL LOGIC

// FIRST CARD

function fillFirstCardHtml(user) {
	const congePay = document.getElementById("congePaye");
	const rtt = document.getElementById("rtt");
	const congeMaladie = document.getElementById("congeMaladie");

	congePay.innerHTML = user.conges_payes + " jours";
	rtt.innerHTML = user.rtt + " jours";
	congeMaladie.innerHTML = user.conges_maladie + " jours";
}
async function getUser() {
	try {
		const user = await fetchUserData(currentUser);
		if (!user) throw new Error("user Not Found in index.js");
		fillFirstCardHtml(user);
	} catch (error) {
		console.error(error);
	}
}
getUser();
// FIRST CARD

// SECOND CARD
const getSumOfRdvsByType = (rnds, status) => {
	let sum = 0;
	rnds.forEach((item) => {
		if (item.status == status) {
			sum += item.duree;
		}
	});
	return sum;
};

function fillSecondCardHtml(rdvs) {
	const en_attente = document.getElementById("en_attente");
	const approuvee = document.getElementById("approuvee");
	const refusee = document.getElementById("refusee");

	// console.log(getSumOfRdvsByType(rdvs, "En attente"));
	en_attente.innerHTML = getSumOfRdvsByType(rdvs, "En attente") + " jours";
	approuvee.innerHTML = getSumOfRdvsByType(rdvs, "Approuvee") + " jours";
	refusee.innerHTML = getSumOfRdvsByType(rdvs, "Refusee") + " jours";
}

async function getUserRendezVous() {
	try {
		let rdvs = await fetchAllRendezVousByUserId(currentUser);
		fillSecondCardHtml(rdvs);
	} catch (error) {
		console.error(error.message);
	}
}
getUserRendezVous();
// SECOND CARD
