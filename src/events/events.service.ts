import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Event, EventDocument } from './schemas/event.schema.js';
import { UpdateEventDto } from './dto/update-event.dto.js';

@Injectable()
export class EventsService {
    constructor(
        @InjectModel(Event.name)
        private readonly eventModel: Model<EventDocument>,
    ) { }

    async findAll() {
        return await this.eventModel.find()
    }

    async create(eventData: Partial<Event>): Promise<EventDocument> {
        const newEvent = new this.eventModel(eventData);

        return newEvent.save();
    }
    async update(id: string, data: UpdateEventDto) {
        const event = this.eventModel.findByIdAndUpdate(
            id,
            data,
            { new: true }
        )

        if (!event) {
            throw new NotFoundException('Event not found')
        }
        return {
            message: 'Event updated successfully', event
        }

    }

    async delete(id: string) {
        const event = this.eventModel.findByIdAndDelete(id)

        if (!event) {
            throw new NotFoundException('Event not found')
        }
        return {
            message: 'Event deleted successfully'
        }
    }
}


