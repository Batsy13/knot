import { mkdir, writeFile } from "node:fs/promises";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { setupApp } from "./setup-app.js";
import { createOpenApiDocument } from "./swagger.js";

const app = await NestFactory.create(AppModule, { logger: ["error"] });
setupApp(app);

const document = createOpenApiDocument(app);
await mkdir("openapi", { recursive: true });
await writeFile("openapi/openapi.json", JSON.stringify(document, null, 2));

await app.close();
