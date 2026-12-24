import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Event, EventDocument } from './schemas/event.schema.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { FindEventsDto } from './dto/find-events.dto.js';

@Injectable()
export class EventsService {
    constructor(
        @InjectModel(Event.name)
        private readonly eventModel: Model<EventDocument>,
    ) { }

    async findAll(filter: FindEventsDto) {
        const page = filter.page || 1;
        const limit = filter.limit || 10;

        const skip = (page - 1) * limit;

        let filterQuery: any = {};

        if (filter.search) {
            filterQuery["title"] = {
                $regex: filter.search,
                $options: 'i'
            };
        }

        if (filter.category) {
            filterQuery["categories.name"] = filter.category;
        }

        if (filter.startDate || filter.endDate) {
            filterQuery.date = {};

            if (filter.startDate) {
                filterQuery.date.$gte = new Date(filter.startDate);
            }

            if (filter.endDate) {
                filterQuery.date.$lte = new Date(filter.endDate);
            }
        }

        const events = await this.eventModel
            .find(filterQuery)
            .skip(skip)
            .limit(limit);

        const eventsCount = await this.eventModel.countDocuments(filterQuery);

        return {
            data: events,
            meta: {
                totalPages: Math.ceil(eventsCount / limit),
                currentPage: page,
                perPage: limit,
                totalItems: eventsCount
            }
        };
    }

    async getById(id: string) {
        const event = await this.eventModel.findById(id)

        if (!event) {
            throw new NotFoundException('Event not found')
        }
        return {
            event
        }
    }

    async create(eventData: CreateEventDto){
        const newEvent = new this.eventModel(eventData);

        return newEvent.save();
    }
    async update(id: string, data: UpdateEventDto) {
        const event = await this.eventModel.findByIdAndUpdate(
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
        const event = await this.eventModel.findByIdAndDelete(id)

        if (!event) {
            throw new NotFoundException('Event not found')
        }
        return {
            message: 'Event deleted successfully'
        }
    }
}


