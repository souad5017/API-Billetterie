import { IsArray, IsDateString, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { CreateTicketCategoryDto } from './create-ticket-category.dto.js';
import { Type } from 'class-transformer';

export class CreateEventDto {
    @IsString()
    @IsNotEmpty()
    title: string

    @IsOptional()
    @IsString()
    description?: string;

    @IsDateString()
    date: string

    @IsString()
    @IsNotEmpty()
    location: string

    @IsArray()
    @ValidateNested({each: true})
    @Type(()=> CreateTicketCategoryDto)
    categories: CreateTicketCategoryDto[]
}