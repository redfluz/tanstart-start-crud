import { ReturnCode } from "../lib/return-code";

export function ok(code: number, payload: Record<string, unknown> = {}) {
	return Response.json({ status: true, code, ...payload });
}

export function fail(error: unknown, code: number = ReturnCode.QueryFailure) {
	const message =
		error instanceof Error
			? error.message
			: typeof error === "string"
				? error
				: "Something went wrong.";

	return Response.json({ status: false, code, message });
}
