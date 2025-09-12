export const currentUser = 1;

// GET ALL USERS
export async function fetchUserData(currentUser) {
	try {
		const response = await fetch(`http://localhost:3000/users/${currentUser}`);
		if (!response.ok)
			throw new Error("HTTPRequest Error in fetching users: " + response.ok);
		const data = await response.json();
		return data;
	} catch (error) {
		console.error(error);
	}
}

// GET ALL LES RENDEZ-rendezVous
export async function fetchAllRendezVousByUserId(userId) {
	try {
		const response = await fetch(
			`http://localhost:3000/rendez_vous?userId=${userId}`
		);
		if (!response.ok) throw new Error("HTTPRequest Error: " + response.ok);
		const data = await response.json();
		return data;
	} catch (error) {
		console.error(error.message);
	}
}

export async function fetchAllRendezVous() {
	try {
		const response = await fetch(`http://localhost:3000/rendez_vous`);
		if (!response.ok) throw new Error("HTTPRequest Error: " + response.ok);
		const data = await response.json();
		return data;
	} catch (error) {
		console.error(error.message);
	}
}

export async function updateRequestStatus(requestId, body) {
	try {
		const response = await fetch(
			`http://localhost:3000/rendez_vous/${requestId}`,
			{
				method: "PATCH",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(body),
			}
		);
		if (!response.ok) throw new Error("Failed to refuse request");
	} catch (err) {
		console.error("Error refusing request:", err);
	}
}

export async function deleteRendezVous(id) {
	try {
		const response = await fetch(`http://localhost:3000/rendez_vous/${id}`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json",
			},
		});

		if (!response.ok) {
			throw new Error("Erreur lors de la suppression du congé");
		}
	} catch (error) {
		console.error(error);
		throw error;
	}
}
