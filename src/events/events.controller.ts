import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { EventsService } from './events.service.js';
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
    @Get(':id')
    getById(@Param('id') id: string) {
        return this.eventsService.getById(id)
    }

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