export const ReturnCode = {
	ConnectionError: 100,
	CreateSuccess: 101,
	AccessDeniedNoMode: 102,
	ReadSuccess: 201,
	UpdateSuccess: 301,
	DeleteSuccess: 401,
	AccessDenied: 500,
	QueryFailure: 601,
} as const;

export type ReturnCode = (typeof ReturnCode)[keyof typeof ReturnCode];
