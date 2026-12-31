import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { CreateReservationDto } from './dto/create-reservation.dto.js';
import { FindReservationsDto } from './dto/find-reservation.dto.js';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id/parse-object-id.pipe.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('reservations')
export class ReservationsController {
    constructor(private readonly reservationsService: ReservationsService) { }

    @UseGuards(JwtAuthGuard)
    @Get()
    getAll(@Req() req: any ,@Query() filter:FindReservationsDto ) {
        return this.reservationsService.getAll(req.user , filter)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('user')
    @Post()
    create(@Req() req:any,@Body() data: CreateReservationDto) {
        return this.reservationsService.create(req.user,data)
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    getById(@Req() req:any ,@Param('id', ParseObjectIdPipe) id: string) {
        return this.reservationsService.getById(req.user , id)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('user')
    @Post(':id/cancel')
    cancelReservation(@Req() req:any,@Param('id') id: string) {
        return this.reservationsService.cancelReservation(req.user,id)
    }

}
