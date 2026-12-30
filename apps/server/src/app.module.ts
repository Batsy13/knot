import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { validateEnv } from "./config/env.js";
import { CoffeesModule } from "./modules/coffees/coffees.module.js";
import { PrismaModule } from "./prisma/prisma.module.js";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
		PrismaModule,
		CoffeesModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
