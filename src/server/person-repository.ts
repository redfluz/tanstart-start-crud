import type { ResultSetHeader, RowDataPacket } from "mysql2";
import type { Person, PersonInput } from "../lib/person";
import { pool } from "./db";

type PersonRow = RowDataPacket & Person;

export async function listPeople(): Promise<Person[]> {
	const [rows] = await pool.query<PersonRow[]>(
		"SELECT personId, name, age FROM person ORDER BY personId DESC",
	);

	return rows.map((row) => ({
		personId: row.personId,
		name: row.name,
		age: row.age,
	}));
}

export async function createPerson(input: PersonInput): Promise<number> {
	const [result] = await pool.execute<ResultSetHeader>(
		"INSERT INTO person (name, age) VALUES (?, ?)",
		[input.name, input.age],
	);

	return result.insertId;
}

export async function updatePerson(
	personId: number,
	input: PersonInput,
): Promise<number> {
	const [result] = await pool.execute<ResultSetHeader>(
		"UPDATE person SET name = ?, age = ? WHERE personId = ?",
		[input.name, input.age, personId],
	);

	return result.affectedRows;
}

export async function deletePerson(personId: number): Promise<number> {
	const [result] = await pool.execute<ResultSetHeader>(
		"DELETE FROM person WHERE personId = ?",
		[personId],
	);

	return result.affectedRows;
}
