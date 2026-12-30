import {
	Body,
	Controller,
	Get,
	Param,
	ParseIntPipe,
	Post,
} from "@nestjs/common";
import {
	ApiCreatedResponse,
	ApiNotFoundResponse,
	ApiOkResponse,
	ApiOperation,
	ApiTags,
} from "@nestjs/swagger";
import { CoffeesService } from "./coffees.service.js";
import { CoffeeDto } from "./dto/coffee.dto.js";
import { CreateCoffeeDto } from "./dto/create-coffee.dto.js";

@ApiTags("coffees")
@Controller("coffees")
export class CoffeesController {
	constructor(private readonly coffeesService: CoffeesService) {}

	@Get()
	@ApiOperation({ summary: "Lista os cafés" })
	@ApiOkResponse({ type: [CoffeeDto] })
	findAll() {
		return this.coffeesService.findAll();
	}

	@Get(":id")
	@ApiOperation({ summary: "Busca um café pelo id" })
	@ApiOkResponse({ type: CoffeeDto })
	@ApiNotFoundResponse({ description: "Café não encontrado" })
	findOne(@Param("id", ParseIntPipe) id: number) {
		return this.coffeesService.findOne(id);
	}

	@Post()
	@ApiOperation({ summary: "Cadastra um café" })
	@ApiCreatedResponse({ type: CoffeeDto })
	create(@Body() dto: CreateCoffeeDto) {
		return this.coffeesService.create(dto);
	}
}
