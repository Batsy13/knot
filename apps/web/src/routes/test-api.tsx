import { useCoffeesControllerFindAllSuspense } from "@Knot/api/generated/api/coffees";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/test-api")({
	component: TestApiPage,
	pendingComponent: () => <p className="p-6">Carregando...</p>,
	errorComponent: ({ error }) => (
		<p className="p-6 text-destructive">{error.message}</p>
	),
});

function TestApiPage() {
	const { data } = useCoffeesControllerFindAllSuspense();

	return <pre className="p-6">{JSON.stringify(data, null, 2)}</pre>;
}
