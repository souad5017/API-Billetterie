import { IsArray, IsDateString, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateTicketCategoryDto } from './update-ticket-category.dto.js';

export class UpdateEventDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    title?: string

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsDateString()
    date?: Date

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    location?: string

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => UpdateTicketCategoryDto)
    categories: UpdateTicketCategoryDto[]
}