import { IsOptional, IsString } from "class-validator";


export class FindReservationsDto {
        @IsOptional()
        @IsString()
        status?: string;
}