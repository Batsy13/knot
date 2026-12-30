import { Injectable, NotFoundException } from "@nestjs/common";
import { CoffeeDto } from "./dto/coffee.dto.js";
import { CreateCoffeeDto } from "./dto/create-coffee.dto.js";

@Injectable()
export class CoffeesService {
	private readonly coffees: CoffeeDto[] = [
		{ id: 1, name: "Espresso", price: 7.5 },
	];

	findAll(): CoffeeDto[] {
		return this.coffees;
	}

	findOne(id: number): CoffeeDto {
		const coffee = this.coffees.find((item) => item.id === id);
		if (!coffee) {
			throw new NotFoundException("Coffee not found");
		}
		return coffee;
	}

	create(dto: CreateCoffeeDto): CoffeeDto {
		const coffee = { id: this.coffees.length + 1, ...dto };
		this.coffees.push(coffee);
		return coffee;
	}
}
