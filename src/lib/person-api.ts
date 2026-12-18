import type { ApiResult, Person, PersonInput } from "./person";

async function call<T>(url: string, init?: RequestInit): Promise<T> {
	const response = await fetch(url, init);
	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}

	const result = (await response.json()) as ApiResult<T>;
	if (!result.status) {
		throw new Error(result.message);
	}

	return result as T;
}

export function fetchPeople(): Promise<Person[]> {
	return call<{ data: Person[] }>("/api/person").then((result) => result.data);
}

export function createPerson(
	input: PersonInput,
): Promise<{ lastInsertId: number }> {
	return call("/api/person", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(input),
	});
}

export function updatePerson(
	personId: number,
	input: PersonInput,
): Promise<Record<string, never>> {
	return call(`/api/person/${personId}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(input),
	});
}

export function deletePerson(personId: number): Promise<Record<string, never>> {
	return call(`/api/person/${personId}`, { method: "DELETE" });
}
