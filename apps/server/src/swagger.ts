import type { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function createOpenApiDocument(app: INestApplication) {
	const config = new DocumentBuilder()
		.setTitle("Knot API")
		.setDescription("Budget control API")
		.setVersion("1.0")
		.addBearerAuth()
		.build();

	return SwaggerModule.createDocument(app, config);
}

export function setupSwagger(app: INestApplication) {
	SwaggerModule.setup("api/docs", app, () => createOpenApiDocument(app), {
		jsonDocumentUrl: "api/docs-json",
	});
}
