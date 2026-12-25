import { Body, Controller, Post } from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';

@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationsService: ReservationsService) { }

    @Post()
    creat(@Body() data: CreateReservationDto){
        return this.reservationsService.creat(data)
    }
}
