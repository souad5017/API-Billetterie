import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Reservation, ReservationDocument } from './schemas/reservation.schema.js';
import { Model } from 'mongoose';
import { Event, EventDocument } from '../events/schemas/event.schema.js';
import { FindReservationsDto } from './dto/find-reservation.dto.js';

@Injectable()
export class ReservationsService {

    constructor(
        @InjectModel(Reservation.name)
        private readonly reservationModel: Model<ReservationDocument>,
        @InjectModel(Event.name)
        private readonly eventModel: Model<EventDocument>
    ) { }
    async getAll(user: any, filter: FindReservationsDto) {
        const filterQuery: any = {};

        console.log(user)
        if (user.role !== 'admin') {
            filterQuery.user = user.id
        }
        if (filter.status) {
            filterQuery.status = filter.status;
        }
        return this.reservationModel.find(filterQuery).populate('event', 'title description date location')
    }

    async create(user:any ,data: CreateReservationDto) {
        const eventId = data.event
        const event = await this.eventModel.findById(eventId)

        if (!event) {
            throw new NotFoundException('Event not found!')
        }

        const eventCategory = event.categories.find(e => e.name === data.category)

        if (!eventCategory) {
            throw new BadRequestException('Category not found')
        }
        if (eventCategory.capacity < data.quantity) {
            throw new BadRequestException('Insufficient stock')
        }
        eventCategory.capacity -= data.quantity
        await event.save()


        const totalPrice = data.quantity * eventCategory.price

        const reservation = await this.reservationModel.create({
            user:user.id,
            event: event._id,
            category: data.category,
            quantity: data.quantity,
            totalPrice: totalPrice,
            status: 'confirmed'

        })

        return { reservation, event }
    }
    async getById(user: any, id: string) {
        console.log(user.id)
        const reservation = await this.reservationModel.findOne(
            { _id: id, user: user.id }
        ).populate('event', 'title description date location');
        if (!reservation) {
            throw new NotFoundException('Reservation not found !')
        }
        if (!reservation.event) {
            throw new NotFoundException('Event not found')
        }

        return {
            reservation
        }

    }
    async cancelReservation(user: any, id: string) {
        const reservation = await this.reservationModel.findOne({ _id: id, user: user.id })
        if (!reservation) {
            throw new NotFoundException('Reservation not found !')
        }
        const event = await this.eventModel.findById(reservation.event)
        if (!event) {
            throw new NotFoundException('Event not found')
        }
        if (reservation.status === "cancelled") {
            throw new BadRequestException('reservation alredy cancelled')
        }

        reservation.status = "cancelled"
        const category = event.categories.find(e => e.name === reservation.category)

        if (!category) {
            throw new NotFoundException('category not found ')
        }
        category.capacity += reservation.quantity

        await event.save()
        await reservation.save()
        return {
            message: "reservation cancelled successfully"
        }
    }
}
