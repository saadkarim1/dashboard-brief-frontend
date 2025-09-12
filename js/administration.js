import {
	fetchUserData,
	fetchAllRendezVous,
	updateRequestStatus,
} from "./utils.js";
// CARDS

const getrendezVousEnAttente = (rnds, status) => {
	let sum = 0;
	rnds.forEach((item) => {
		if (item.status == status) {
			sum++;
		}
	});
	return sum;
};

function fillSecondCardHtml(rnds) {
	const en_attente = document.getElementById("en_attente");
	const approuvee = document.getElementById("approuvee");
	const refusee = document.getElementById("refusee");

	en_attente.innerHTML = getrendezVousEnAttente(rnds, "En attente");
	approuvee.innerHTML = getrendezVousEnAttente(rnds, "Approuvee");
	refusee.innerHTML = getrendezVousEnAttente(rnds, "Refusee");
}

async function getAllRendezVous() {
	try {
		const data = await fetchAllRendezVous();
		fillSecondCardHtml(data);
		fillCongesSection(data);
	} catch (error) {
		console.error(error.message);
	}
}
getAllRendezVous();
// CARDS

// APPROUVEE CONGE
async function handleApprouveEvent(requestId) {
	try {
		// 1. Get the request details
		const reqRes = await fetch(
			`http://localhost:3000/rendez_vous/${requestId}`
		);
		if (!reqRes.ok) throw new Error("Failed to fetch request");
		const request = await reqRes.json();

		// 2. Get the user info
		const userRes = await fetchUserData(request.userId);

		//Check the balance
		if (userRes.conges_payes < request.duree) {
			alert(
				`Impossible d'approuver: ${user.name} n'a que ${userRes.conges_payes} jours restants.`
			);
			return;
		}

		// 3. Update the request status
		const response = await updateRequestStatus(requestId, {
			status: "Approuvee",
		});

		// 4. Subtract duree from conges_payes
		const newBalance = userRes.conges_payes - request.duree;
		console.log(newBalance);

		await fetch(`http://localhost:3000/users/${request.userId}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ conges_payes: newBalance }),
		});
	} catch (err) {
		console.error("Error approving request:", err);
	}
}

// APPROUVEE CONGE
// APPROUVEE CONGE
async function handleRefuseEvent(requestId) {
	try {
		const response = await updateRequestStatus(requestId, {
			status: "Refusee",
		});
	} catch (err) {
		console.error("Error refusing request:", err);
	}
}

// APPROUVEE CONGE

// COGES SECTION
// FILL CONGES SECTION
const congesSection = document.getElementById("congesSection");

function fillCongesSection(rdvs) {
	rdvs.forEach(async (element) => {
		let user = await fetchUserData(element.userId);
		switch (element.status) {
			case "En attente":
				congesSection.innerHTML += `	<div
								class="bg-white rounded-lg border-[1px] border-slate-300 p-4"
							>
								<div class="flex justify-between items-center mb-4">
									<div class="flex gap-1.5 items-center">
										<img
											src="/assets/image copy 2.png"
											alt=""
											class="w-[40px] h-[40px] md:w-[45px] md:h-[45px] xl:w-[50px] xl:h-[50px]"
										/>
										<div>
											<h4 id="username"
												class="text-[13px] md:text-[15px] xl:text-[17px] font-medium text-slate-800"
											>
												${user.name}
											</h4>
											<p
												class="text-[12px] md:text-[13px] xl:text-[14px] font-medium text-slate-500"
											>
												${user.post}
											</p>
										</div>
									</div>
									<div
										class="rounded-full py-1 px-1.5 bg-[#fff7ec] text-[12px] text-[#f8ab4b] font-medium"
									>
										En attante
									</div>
								</div>
								<div class="text-slate-500 text-[13px] md:text-[15px]">
									<div class="flex justify-between items-center mb-2.5">
										<p>Type :</p>
										<p>${element.title}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Du :</p>
										<p>${element.date_debut}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Au :</p>
										<p>${element.date_fin}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Duree :</p>
										<p>${element.duree} jour</p>
									</div>
								</div>
								<div
									class="flex justify-between items-center md:mb-2.5 lg:text-[15px]"
								>
									<button
									data-id="${element.id}" 
										class="approve-btn text-[#3c8773] text-[12px] md:text-[15px] rounded-md bg-[#e8fff9] w-[49%] py-0.5 md:py-1.5 lg:py-2 border border-[#3c8773] flex items-center gap-1 justify-center cursor-pointer font-medium"
									>
										<svg
											xmlns="http://www.w3.org/2000/svg"
											height="24px"
											viewBox="0 -960 960 960"
											width="24px"
											fill="#3c8773"
										>
											<path
												d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
											/>
										</svg>
										Approuve
									</button>
									<button
									data-id="${element.id}"
										class="refuse-btn text-[#d73029] text-[12px] md:text-[15px] bg-[#f3e3e5] rounded-md w-[49%] py-0.5 md:py-1.5 lg:py-2 border border-[#d73029] flex items-center gap-1 justify-center cursor-pointer"
									>
										<svg
											xmlns="http://www.w3.org/2000/svg"
											height="24px"
											viewBox="0 -960 960 960"
											width="24px"
											fill="#d73029"
										>
											<path
												d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
											/>
										</svg>
										Refuser
									</button>
								</div>
							</div>`;

				break;
			case "Approuvee":
				congesSection.innerHTML += `<div
								class="bg-white rounded-lg border-[1px] border-slate-300 p-4"
							>
								<div class="flex justify-between items-center mb-4">
									<div class="flex gap-1.5 items-center">
										<img
											src="/assets/image copy 2.png"
											alt=""
											class="w-[40px] h-[40px] md:w-[45px] md:h-[45px] xl:w-[50px] xl:h-[50px]"
										/>
										<div>
											<h4 class="username"
												class="text-[13px] md:text-[15px] xl:text-[17px] font-medium text-slate-800"
											>
												${user.name}
											</h4>
											<p
												class="text-[12px] md:text-[13px] xl:text-[14px] font-medium text-slate-500"
											>
												${user.post}
											</p>
										</div>
									</div>
									<div
										class="rounded-full py-1 px-1.5 bg-[#e8fff9] text-[12px] text-[#3c8773] font-medium"
									>
										Approuve
									</div>
								</div>
								<div class="text-slate-500 text-[13px] md:text-[15px]">
									<div class="flex justify-between items-center mb-2.5">
										<p>Type :</p>
										<p>${element.type}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Du :</p>
										<p>${element.date_debut}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Au :</p>
										<p>${element.date_fin}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Duree :</p>
										<p>${element.duree} jour</p>
									</div>
								</div>
								<div class="flex items-center md:mb-2.5 lg:text-[15px]">
									<button
										class="text-[#fff] w-full text-[12px] md:text-[15px] rounded-md bg-[#3c8773] py-0.5 md:py-1.5 lg:py-2 border border-[#3c8773] flex items-center gap-1 justify-center cursor-pointer font-medium"
									>
										<svg
											xmlns="http://www.w3.org/2000/svg"
											height="24px"
											viewBox="0 -960 960 960"
											width="24px"
											fill="#fff"
										>
											<path
												d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
											/>
										</svg>
										Approuved
									</button>
								</div>
							</div>`;
				break;
			case "Refusee":
				congesSection.innerHTML += `	<div
								class="bg-white rounded-lg border-[1px] border-slate-300 p-4"
							>
								<div class="flex justify-between items-center mb-4">
									<div class="flex gap-1.5 items-center">
										<img
											src="/assets/image copy 2.png"
											alt=""
											class="w-[40px] h-[40px] md:w-[45px] md:h-[45px] xl:w-[50px] xl:h-[50px]"
										/>
										<div>
											<h4
												class="text-[13px] md:text-[15px] xl:text-[17px] font-medium text-slate-800"
											>
												${user.name}
											</h4>
											<p
												class="text-[12px] md:text-[13px] xl:text-[14px] font-medium text-slate-500"
											>
												${user.post}
											</p>
										</div>
									</div>
									<div
										class="rounded-full py-1 px-1.5 bg-[#f3e3e5] text-[12px] text-[#d73029] font-medium"
									>
										Refusee
									</div>
								</div>
								<div class="text-slate-500 text-[13px] md:text-[15px]">
									<div class="flex justify-between items-center mb-2.5">
										<p>Type :</p>
										<p>${element.title}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Du :</p>
										<p>${element.date_debut}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Au :</p>
										<p>${element.date_fin}</p>
									</div>
									<div class="flex justify-between items-center mb-2.5">
										<p>Duree :</p>
										<p>${element.duree} jour</p>
									</div>
								</div>
								<div class="flex items-center md:mb-2.5 lg:text-[15px]">
									<button
										class="text-[#fff] text-[12px] md:text-[15px] bg-[#d73029] rounded-md w-full py-0.5 md:py-1.5 lg:py-2 border border-[#d73029] flex items-center gap-1 justify-center cursor-pointer"
									>
										<svg
											xmlns="http://www.w3.org/2000/svg"
											height="24px"
											viewBox="0 -960 960 960"
											width="24px"
											fill="#fff"
										>
											<path
												d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
											/>
										</svg>
										Refused
									</button>
								</div>
							</div>`;
				break;
			default:
				break;
		}
		document.querySelectorAll(".approve-btn").forEach((btn) => {
			btn.addEventListener("click", async (e) => {
				const requestId = e.currentTarget.getAttribute("data-id");
				await handleApprouveEvent(requestId);
			});
		});
		document.querySelectorAll(".refuse-btn").forEach((btn) => {
			btn.addEventListener("click", async (e) => {
				const requestId = e.currentTarget.getAttribute("data-id");
				await handleRefuseEvent(requestId);
			});
		});
	});
}
// FILL CONGES SECTION
// COGES SECTION
