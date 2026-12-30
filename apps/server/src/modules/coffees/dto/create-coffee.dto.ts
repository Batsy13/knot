import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateCoffeeDto {
	@ApiProperty({ example: "Espresso" })
	@IsString()
	@IsNotEmpty()
	name!: string;

	@ApiProperty({ example: 7.5, minimum: 0 })
	@IsNumber()
	@Min(0)
	price!: number;
}
