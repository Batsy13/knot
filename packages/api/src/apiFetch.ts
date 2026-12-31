const API_URL = import.meta.env.VITE_API_URL;

export class HttpError extends Error {
	constructor(
		public readonly status: number,
		message: string,
	) {
		super(message);
	}
}

export async function apiFetch<T>(
	url: string,
	init: RequestInit = {},
): Promise<T> {
	const headers = new Headers(init.headers);
	if (init.body && !headers.has("Content-Type")) {
		headers.set("Content-Type", "application/json");
	}

	const path = url.replace(/^\/api\/v1/, "");
	const response = await fetch(`${API_URL}${path}`, {
		...init,
		headers,
		credentials: "include",
	});
	const isJson = response.headers
		.get("content-type")
		?.includes("application/json");
	const body = isJson ? await response.json() : await response.text();

	if (!response.ok) {
		const { message } = isJson ? (body as { message?: string | string[] }) : {};
		throw new HttpError(
			response.status,
			[message ?? response.statusText].flat().join(", "),
		);
	}

	return body as T;
}
