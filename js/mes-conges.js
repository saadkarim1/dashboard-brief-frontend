import {
	currentUser,
	fetchAllRendezVousByUserId,
	fetchUserData,
	deleteRendezVous,
} from "./utils.js";

const solde = document.getElementById("solde");

async function getUser() {
	try {
		const data = await fetchUserData(currentUser);
		solde.innerHTML = data.conges_payes;
	} catch (error) {
		console.error(error);
	}
}

getUser();

const getrendezVous = (rnds, status) => {
	let arr = rnds.filter((item) => item.status == status);
	return arr.length;
};

// FOR CARDS
function fillSecondCardHtml(rnds) {
	const en_attente = document.getElementById("en_attente");
	const approuvee = document.getElementById("approuvee");
	const refusee = document.getElementById("refusee");

	en_attente.innerHTML = getrendezVous(rnds, "Enattente");
	approuvee.innerHTML = getrendezVous(rnds, "Approuvee");
	refusee.innerHTML = getrendezVous(rnds, "Refusee");
}
// FOR CARDS
// FILL CONGES SECTION
const congesSection = document.getElementById("congesSection");
const modifyPopup = document.getElementById("modifyPopup");
const popupDateDebut = document.getElementById("popupDateDebut");
const popupDateFin = document.getElementById("popupDateFin");
const popupType = document.getElementById("popupType");
let currentEditingId = null;
function fillCongesSection(rdvs) {
	rdvs.forEach((element) => {
		switch (element.status) {
			case "En attente":
				congesSection.innerHTML += `<div
					class="bg-white rounded-lg border-[1px] border-slate-300 py-4 px-4 my-6"
				>
					<div class="flex items-center justify-between">
						<div class="flex items-center justify-center space-x-2">
							<h3>${element.title}</h3>
							<div
								class="rounded-full py-1 px-1.5 bg-[#fff7ec] text-[10px] flex items-center justify-center space-x-1 font-medium text-[#f8ab4b]"
							>
								<div>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										height="14px"
										viewBox="0 -960 960 960"
										width="14px"
										fill="#f8ab4b"
									>
										<path
											d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"
										/>
									</svg>
								</div>
								En attente
							</div>
						</div>
						<div class="flex space-x-2">
							<button
							data-id="${element.id}"
								class="modify-btn border-[1px] border-[#4487d2] bg-[#ebf5ff] py-0.5 px-1.5 sm:py-1 sm:px-2 rounded-sm flex text-[10px] md:text-[12px] space-x-0.5 items-center font-medium cursor-pointer text-[#4487d2]"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 -960 960 960"
									fill="#4487d2"
									class="w-[14px] md:w-[18px] h-[14px] md:h-[18px]"
								>
									<path
										d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h357l-80 80H200v560h560v-278l80-80v358q0 33-23.5 56.5T760-120H200Zm280-360ZM360-360v-170l367-367q12-12 27-18t30-6q16 0 30.5 6t26.5 18l56 57q11 12 17 26.5t6 29.5q0 15-5.5 29.5T897-728L530-360H360Zm481-424-56-56 56 56ZM440-440h56l232-232-28-28-29-28-231 231v57Zm260-260-29-28 29 28 28 28-28-28Z"
									/>
								</svg>
								<span>Modifier</span>
							</button>
							<button
							data-id="${element.id}"
								class="delete-btn border-[1px] border-[#d73029] py-1 px-2 rounded-sm flex bg-[#f3e3e5] text-[10px] md:text-[12px] space-x-0.5 items-center font-medium cursor-pointer text-[#d73029]"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 -960 960 960"
									fill="#d73029"
									class="w-[14px] md:w-[18px] h-[14px] md:h-[18px]"
								>
									<path
										d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm80-160h80v-360h-80v360Zm160 0h80v-360h-80v360Z"
									/>
								</svg>
								<span>Supprimer</span>
							</button>
						</div>
					</div>
					<div class="my-4">
						<div
							class="flex items-center justify-between text-slate-600 font-medium"
						>
							<div class="w-[33%]">Date</div>
							<div class="w-[33%]">Duree</div>
							<div class="w-[33%]">Type</div>
						</div>
						<div
							class="flex items-center justify-between text-slate-600 text-[14px]"
						>
							<div class="w-[33%]">
							<span class="date-debut">${element.date_debut}
							</span> <br />
							<span class="date-fin">${element.date_fin}
							</span>
								
								
							</div>
							<div class="w-[33%]">${element.duree} jours</div>
							<div class="type w-[33%]">${element.type}</div>
						</div>
					</div>
				</div>`;

				break;
			case "Approuvee":
				congesSection.innerHTML += `	<div
					class="bg-white rounded-lg border-[1px] border-slate-300 py-4 px-4 my-6"
				>
					<div class="flex items-center justify-between">
						<div class="flex items-center justify-center space-x-2">
							<h3>${element.title}</h3>
							<div
								class="rounded-full py-1 px-1.5 text-[10px] bg-[#e8fff9] flex items-center justify-center space-x-1 font-medium text-[#3c8773]"
							>
								<div>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										height="14px"
										viewBox="0 -960 960 960"
										width="14px"
										fill="#3c8773"
									>
										<path
											d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
										/>
									</svg>
								</div>
								Approuvé
							</div>
						</div>
						<div class="text-[#3c8773] text-[12px] md:text-[14px] font-medium">
							<p>Approuvé par Jean Martin</p>
						</div>
					</div>
                    <div class="my-4">
						<div
							class="flex items-center justify-between text-slate-600 font-medium"
						>
							<div class="w-[33%]">Date</div>
							<div class="w-[33%]">Duree</div>
							<div class="w-[33%]">Type</div>
						</div>
						<div
							class="flex items-center justify-between text-slate-600 text-[14px]"
						>
							<div class="w-[33%]">
								${element.date_debut} <br />
								${element.date_fin}
							</div>
							<div class="w-[33%]">${element.duree} jours</div>
							<div class="w-[33%]">${element.type}</div>
						</div>
					</div>
				</div>`;
				break;
			case "Refusee":
				congesSection.innerHTML += `<div
					class="bg-white rounded-lg border-[1px] border-slate-300 py-4 px-4 my-6"
				>
					<div class="flex items-center justify-between">
						<div class="flex items-center justify-center space-x-2">
							<h3>${element.title}</h3>
							<div
								class="rounded-full py-1 px-1.5 bg-[#f3e3e5] text-[10px] flex items-center justify-center space-x-1 font-medium text-[#d73029]"
							>
								<div>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										height="14px"
										viewBox="0 -960 960 960"
										width="14px"
										fill="#d73029"
									>
										<path
											d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
										/>
									</svg>
								</div>
								Refusé
							</div>
						</div>
						<div class="text-[#d73029] text-[12px] md:text-[14px] font-medium">
							<p>Refusé par Jean Martin</p>
						</div>
					</div>
                    <div class="my-4">
						<div
							class="flex items-center justify-between text-slate-600 font-medium"
						>
							<div class="w-[33%]">Date</div>
							<div class="w-[33%]">Duree</div>
							<div class="w-[33%]">Type</div>
						</div>
						<div
							class="flex items-center justify-between text-slate-600 text-[14px]"
						>
							<div class="w-[33%]">
								${element.date_debut} <br />
								${element.date_fin}
							</div>
							<div class="w-[33%]">${element.duree} jours</div>
							<div class="w-[33%]">${element.type}</div>
						</div>
					</div>
				</div>`;
				break;
			default:
				break;
		}
	});
	congesSection.addEventListener("click", async (e) => {
		const deleteBtn = e.target.closest(".delete-btn");
		if (!deleteBtn) return; // clicked outside a delete button

		const id = deleteBtn.dataset.id;

		const confirmed = confirm("Êtes-vous sûr de vouloir supprimer ce congé ?");
		if (!confirmed) return;

		try {
			await deleteRendezVous(id);
		} catch (error) {
			console.error(error);
			alert("Erreur lors de la suppression !");
		}
	});

	// Open popup on "Modify" click
	congesSection.addEventListener("click", (e) => {
		const modifyBtn = e.target.closest(".modify-btn");
		if (!modifyBtn) return;

		const card = modifyBtn.closest(".bg-white");
		currentEditingId = modifyBtn.dataset.id;

		// // Pre-fill fields
		popupDateDebut.value = card.querySelector(".date-debut").innerText;
		popupDateFin.value = card.querySelector(".date-fin").innerText;
		popupType.value = card.querySelector(".type").innerText;

		modifyPopup.classList.remove("hidden");
	});

	// Cancel button
	document.getElementById("popupCancel").addEventListener("click", () => {
		modifyPopup.classList.add("hidden");
		currentEditingId = null;
	});

	document.getElementById("popupModify").addEventListener("click", async () => {
		if (!currentEditingId) return;

		const updatedData = {
			date_debut: popupDateDebut.value,
			date_fin: popupDateFin.value,
			type: popupType.value,
		};

		try {
			await updateRendezVous(currentEditingId, updatedData);

			// Update DOM
			const card = document
				.querySelector(`.modify-btn[data-id='${currentEditingId}']`)
				.closest(".bg-white");
			card.querySelector(".date-debut").innerText = updatedData.date_debut;
			card.querySelector(".date-fin").innerText = updatedData.date_fin;
			card.querySelector(".type").innerText = updatedData.type;

			modifyPopup.classList.add("hidden");
			currentEditingId = null;

			// alert("Congé modifié avec succès !");
		} catch (error) {
			alert("Erreur lors de la mise à jour !");
		}
	});
}
// FILL CONGES SECTION

async function getAllRendezVous() {
	try {
		const data = await fetchAllRendezVousByUserId(currentUser);
		fillSecondCardHtml(data);
		fillCongesSection(data);
	} catch (error) {
		console.error(error.message);
	}
}
getAllRendezVous();

// SECOND CARD

async function updateRendezVous(id, updatedData) {
	try {
		const response = await fetch(`http://localhost:3000/rendez_vous/${id}`, {
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(updatedData),
		});

		if (!response.ok) {
			throw new Error("Erreur lors de la mise à jour du congé");
		}

		return await response.json();
	} catch (error) {
		console.error(error);
		throw error;
	}
}
