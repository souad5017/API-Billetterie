import { Controller, Post, Body, Get, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { FindEventsDto } from './dto/find-events.dto.js';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id/parse-object-id.pipe.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('events')
export class EventsController {
    constructor(
        private readonly eventsService: EventsService,
    ) { }
    @Get()
    Get(@Query() filter: FindEventsDto) {
        return this.eventsService.findAll(filter)
    }
    @Get(':id')
    getById(@Param('id', ParseObjectIdPipe) id: string) {
        return this.eventsService.getById(id)
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() eventData: CreateEventDto) {
        return this.eventsService.create(eventData);
    }

    @Post(':id')
    update(@Param('id') id: string, @Body() data: UpdateEventDto) {
        return this.eventsService.update(id, data)
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.eventsService.delete(id)
    }
}