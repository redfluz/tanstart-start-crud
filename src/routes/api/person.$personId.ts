import { createFileRoute } from "@tanstack/solid-router";
import { personInputSchema } from "../../lib/person";
import { ReturnCode } from "../../lib/return-code";
import { fail, ok } from "../../server/api-response";
import { deletePerson, updatePerson } from "../../server/person-repository";

function parsePersonId(raw: string): number | null {
	const personId = Number(raw);
	return Number.isInteger(personId) && personId > 0 ? personId : null;
}

export const Route = createFileRoute("/api/person/$personId")({
	server: {
		handlers: {
			PUT: async ({ request, params }) => {
				try {
					const personId = parsePersonId(params.personId);
					if (personId === null) {
						return fail("Invalid person id.", ReturnCode.AccessDenied);
					}

					const parsed = personInputSchema.safeParse(await request.json());
					if (!parsed.success) {
						return fail(
							parsed.error.issues.map((issue) => issue.message).join(" "),
							ReturnCode.AccessDenied,
						);
					}

					const affectedRows = await updatePerson(personId, parsed.data);
					if (affectedRows === 0) {
						return fail("Person not found.");
					}

					return ok(ReturnCode.UpdateSuccess);
				} catch (error) {
					return fail(error);
				}
			},
			DELETE: async ({ params }) => {
				try {
					const personId = parsePersonId(params.personId);
					if (personId === null) {
						return fail("Invalid person id.", ReturnCode.AccessDenied);
					}

					const affectedRows = await deletePerson(personId);
					if (affectedRows === 0) {
						return fail("Person not found.");
					}

					return ok(ReturnCode.DeleteSuccess);
				} catch (error) {
					return fail(error);
				}
			},
		},
	},
});
