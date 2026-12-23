import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { Event } from './schemas/event.schema.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';

@Controller('events')
export class EventsController {
    constructor(
        private readonly eventsService: EventsService,
    ) { }
    @Get()
    Get() {
        return this.eventsService.findAll()
    }

    @Post()
    create(@Body() eventData: CreateEventDto) {
        return this.eventsService.create(eventData);
    }

    @Post(':id')
    update(@Param('id') id: string, @Body() data: UpdateEventDto) {
        return this.eventsService.update(id, data)
    }
}