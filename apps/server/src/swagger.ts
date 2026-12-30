import type { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function setupSwagger(app: INestApplication) {
	const config = new DocumentBuilder()
		.setTitle("Knot API")
		.setDescription("Budget control API")
		.setVersion("1.0")
		.addBearerAuth()
		.build();

	SwaggerModule.setup(
		"api/docs",
		app,
		() => SwaggerModule.createDocument(app, config),
		{
			jsonDocumentUrl: "api/docs-json",
		},
	);
}
