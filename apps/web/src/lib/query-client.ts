import { HttpError } from "@Knot/api/apiFetch";
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 30_000,
			retry: (failureCount, error) =>
				!(error instanceof HttpError && error.status < 500) && failureCount < 2,
		},
	},
});
