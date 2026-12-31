import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { setupApp } from "./setup-app.js";
import { setupSwagger } from "./swagger.js";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	setupApp(app);

	app.enableCors({
		origin: process.env.CORS_ORIGIN ?? "http://localhost:3001",
		credentials: true,
	});

	if (process.env.NODE_ENV !== "production") {
		setupSwagger(app);
	}

	app.enableShutdownHooks();

	await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
