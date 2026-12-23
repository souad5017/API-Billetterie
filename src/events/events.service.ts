import { Injectable } from '@nestjs/common';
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
        return this.eventModel.findByIdAndUpdate(
            id,
            data,
            { new: true }
        )
    }
}


