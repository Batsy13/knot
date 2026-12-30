import { type INestApplication, ValidationPipe } from "@nestjs/common";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter.js";

export function setupApp(app: INestApplication) {
	app.setGlobalPrefix("/api/v1");

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
		}),
	);

	app.useGlobalFilters(new AllExceptionsFilter());
}
