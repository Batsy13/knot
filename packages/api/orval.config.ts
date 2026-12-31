import { defineConfig } from "orval";

export default defineConfig({
	api: {
		input: {
			target: "../../apps/server/openapi/openapi.json",
		},
		output: {
			client: "react-query",
			mode: "tags",
			formatter: "biome",
			clean: true,
			schemas: "./src/generated/model",
			target: "./src/generated/api",
			override: {
				query: {
					useSuspenseQuery: true,
				},
				fetch: {
					forceSuccessResponse: false,
					includeHttpResponseReturnType: false,
				},
				mutator: {
					path: "./src/apiFetch.ts",
					name: "apiFetch",
				},
			},
		},
	},
});
