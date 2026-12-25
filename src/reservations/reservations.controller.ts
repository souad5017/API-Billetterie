import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';

@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationsService: ReservationsService) { }

    @Get()
    getAll(){
        return this.reservationsService.getAll()
    }

    @Post()
    creat(@Body() data: CreateReservationDto){
        return this.reservationsService.creat(data)
    }

    @Get(':id')
    getById(@Param('id') id:string){
        return this.reservationsService.getById(id)
    }

    @Post(':id/cancel')
    cancelReservation(@Param('id') id:string){
       return this.reservationsService.cancelReservation(id)
    }

}
