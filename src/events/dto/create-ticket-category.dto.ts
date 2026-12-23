import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Min } from "class-validator";



export class CreateTicketCategoryDto {
    @IsNotEmpty()
    @IsString()
    name: string

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    price: number

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    @IsInt()
    @Min(1)
    capacity: number

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    @IsInt()
    availableSeats: number
}