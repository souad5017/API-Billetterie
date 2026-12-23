import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min } from "class-validator";



export class UpdateTicketCategoryDto {
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    name?: string

    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    price?: number

    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    @IsInt()
    @Min(1)
    capacity?: number

    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    @IsInt()
    availableSeats?: number
}