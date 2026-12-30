import { ApiProperty } from "@nestjs/swagger";
import { CreateCoffeeDto } from "./create-coffee.dto.js";

export class CoffeeDto extends CreateCoffeeDto {
	@ApiProperty({ example: 1 })
	id!: number;
}
