import { z } from "zod";

export interface Person {
	personId: number;
	name: string;
	age: number;
}

export const personInputSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Name is required.")
		.max(150, "Name must be 150 characters or fewer."),
	age: z.coerce
		.number()
		.int("Age must be a whole number.")
		.min(0, "Age cannot be negative.")
		.max(150, "Age must be 150 or lower."),
});

export type PersonInput = z.infer<typeof personInputSchema>;

export type ApiResult<T> =
	| ({ status: true; code: number } & T)
	| { status: false; code: number; message: string };
