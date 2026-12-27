import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';
import { FindReservationsDto } from './dto/find-reservation.dto.js';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id/parse-object-id.pipe.js';

@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationsService: ReservationsService) { }

    @Get()
    getAll(@Query() filter:FindReservationsDto){
        return this.reservationsService.getAll(filter)
    }

    @Post()
    creat(@Body() data: CreateReservationDto){
        return this.reservationsService.creat(data)
    }

    @Get(':id')
    getById(@Param('id' , ParseObjectIdPipe) id:string){
        return this.reservationsService.getById(id)
    }

    @Post(':id/cancel')
    cancelReservation(@Param('id') id:string){
       return this.reservationsService.cancelReservation(id)
    }

}
