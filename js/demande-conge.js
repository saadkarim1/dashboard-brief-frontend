import {
	currentUser,
	fetchAllRendezVous,
	fetchAllRendezVousByUserId,
} from "./utils.js";

async function getTheLastIdOfRequests() {
	const data = await fetchAllRendezVous();
	const lastId = data[data.length - 1].id;
	return lastId;
}

document.getElementById("congeForm").addEventListener("submit", async (e) => {
	e.preventDefault();

	const title = document.getElementById("title").value;
	const dateDebut = document.getElementById("dateDebut").value;
	const dateFin = document.getElementById("dateFin").value;
	const typeConge = document.getElementById("typeConge").value;
	const justification = document.getElementById("justification").value;

	if (!title || !dateDebut || !dateFin || !typeConge) {
		alert("Veuillez remplir tous les champs obligatoires.");
		return;
	}

	const start = new Date(dateDebut);
	const end = new Date(dateFin);

	if (end < start) {
		alert("La date de fin ne peut pas être avant la date de début.");
		return;
	}

	const duree = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1; // inclusive

	const newRequest = {
		id: (await getTheLastIdOfRequests()) + 1,
		title: title,
		date_debut: dateDebut,
		date_fin: dateFin,
		duree: duree,
		type: typeConge,
		justification: justification,
		status: "En attente",
		userId: currentUser,
	};

	try {
		console.log(newRequest);
		const response = await fetch("http://localhost:3000/rendez_vous", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(newRequest),
		});

		if (!response.ok) throw new Error("Erreur lors de l’envoi de la demande");

		const result = await response.json();
		console.log("Demande ajoutée:", result);

		alert("Votre demande a été soumise avec succès ✅");

		// // Optionally reset form
		// e.target.reset();
		console.log("in side the try");
	} catch (error) {
		console.error(err);
		alert("Erreur lors de la soumission ❌");
	}
});

async function printLastTwoRequests() {
	const lasetRequest = document.getElementById("lastDemande");

	const data = await fetchAllRendezVousByUserId(currentUser);
	let arr = [data[data.length - 1], data[data.length - 2]];

	arr.forEach((item) => {
		console.log(item);
		switch (item.status) {
			case "En attente":
				lasetRequest.innerHTML += `<div class="border-b border-slate-200 flex items-center py-2">
							<div
								class="w-[80%] flex items-center gap-2 text-[12px] sm:text-[13px] lg:text-[15px] font-medium text-slate-600"
							>
								<span
									class="rounded-full bg-[#f8ab4b] h-2 w-2 md:h-2.5 md:w-2.5 lg:h-3 lg:w-3"
								></span>
								<div>
									<h4 class="text-[13px] sm:text-[14px] lg:text-[16px]">
										${item.title}
									</h4>
									<p>${item.date_debut} - ${item.date_fin}</p>
								</div>
							</div>
							<div
								class="w-[20%] flex items-center justify-center text-[#f8ab4b] text-[12px] sm:text-[13px] lg:text-[14.5px]"
							>
								${item.status}
							</div>
						</div>`;
				break;
			case "Approuvee":
				lasetRequest.innerHTML += `<div class="border-b border-slate-200 flex items-center py-2">
							<div
								class="w-[80%] flex items-center gap-2 text-[12px] sm:text-[13px] lg:text-[15px] font-medium text-slate-600"
							>
								<span
									class="rounded-full bg-[#29c057] h-2 w-2 md:h-2.5 md:w-2.5 lg:h-3 lg:w-3"
								></span>
								<div>
									<h4 class="text-[13px] sm:text-[14px] lg:text-[16px]">
										${item.title}
									</h4>
									<p>${item.date_debut} - ${item.date_fin}</p>
								</div>
							</div>
							<div
								class="w-[20%] flex items-center justify-center text-[#29c057] text-[12px] sm:text-[13px] lg:text-[14.5px]"
							>
								Approuve
							</div>
						</div>`;
				break;
			case "Refusee":
				lasetRequest.innerHTML += `<div class="border-b border-slate-200 flex items-center py-2">
							<div
								class="w-[80%] flex items-center gap-2 text-[12px] sm:text-[13px] lg:text-[15px] font-medium text-slate-600"
							>
								<span
									class="rounded-full bg-[#d73029] h-2 w-2 md:h-2.5 md:w-2.5 lg:h-3 lg:w-3"
								></span>
								<div>
									<h4 class="text-[13px] sm:text-[14px] lg:text-[16px]">
										${item.title}
									</h4>
									<p>${item.date_debut} - ${item.date_fin}</p>
								</div>
							</div>
							<div
								class="w-[20%] flex items-center justify-center text-[#d73029] text-[12px] sm:text-[13px] lg:text-[14.5px]"
							>
								Refusee
							</div>
						</div>`;
				break;

			default:
				break;
		}
	});
	console.log(arr);
}
printLastTwoRequests();
