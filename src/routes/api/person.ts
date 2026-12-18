import { createFileRoute } from "@tanstack/solid-router";
import { personInputSchema } from "../../lib/person";
import { ReturnCode } from "../../lib/return-code";
import { fail, ok } from "../../server/api-response";
import { createPerson, listPeople } from "../../server/person-repository";

export const Route = createFileRoute("/api/person")({
	server: {
		handlers: {
			GET: async () => {
				try {
					return ok(ReturnCode.ReadSuccess, { data: await listPeople() });
				} catch (error) {
					return fail(error);
				}
			},
			POST: async ({ request }) => {
				try {
					const parsed = personInputSchema.safeParse(await request.json());
					if (!parsed.success) {
						return fail(
							parsed.error.issues.map((issue) => issue.message).join(" "),
							ReturnCode.AccessDenied,
						);
					}

					const lastInsertId = await createPerson(parsed.data);
					return ok(ReturnCode.CreateSuccess, { lastInsertId });
				} catch (error) {
					return fail(error);
				}
			},
		},
	},
});
