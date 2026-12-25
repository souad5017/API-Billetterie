import { IsInt, IsMongoId, IsNotEmpty, IsString, Min } from "class-validator";


export class CreateReservationDto {

    @IsNotEmpty()
    @IsMongoId()
    event: string


    @IsNotEmpty()
    @IsString()
    category: string;

    @IsNotEmpty()
    @IsInt()
    @Min(1)
    quantity: number;

}