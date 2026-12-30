
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { Event } from "../../events/schemas/event.schema.js";
import { User } from "../../users/schemas/user.schema.js";

export type ReservationDocument = HydratedDocument<Reservation>;

@Schema({ timestamps: true })
export class Reservation {

    @Prop({
        required: true,
        type: Types.ObjectId, ref: User.name
    })
    user!: Types.ObjectId

    @Prop({
        type: Types.ObjectId, ref: Event.name,
        required: true
    })
    event!: Types.ObjectId;

    @Prop({ required: true })
    category!: string;

    @Prop({ required: true, min: 1 })
    quantity!: number;

    @Prop({ required: true, min: 0 })
    totalPrice!: number;

    @Prop({
        required: true,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    })
    status!: string;
}

export const ReservationSchema = SchemaFactory.createForClass(Reservation);
