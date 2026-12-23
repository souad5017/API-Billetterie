import { Controller, Post, Body } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { Event } from './schemas/event.schema.js';

@Controller('events')
export class EventsController {
  constructor(
    private readonly eventsService: EventsService,
  ) {}

  @Post()
  create(@Body() eventData: Partial<Event>) {
    return this.eventsService.create(eventData);
  }
}