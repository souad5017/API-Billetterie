
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EventDocument = HydratedDocument<Event>;

@Schema({ _id: false })
export class TicketCategory {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, min: 0 })
  price!: number;

  @Prop({ required: true, min: 1 })
  capacity!: number;

  @Prop({ required: true, min: 0 })
  availableSeats!: number;
}

export const TicketCategorySchema =
  SchemaFactory.createForClass(TicketCategory);

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true, trim: true })
  title!: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  date!: Date;

  @Prop({ required: true })
  location!: string;

  @Prop({ type: [TicketCategorySchema], default: [] })
  categories!: TicketCategory[];
}

export const EventSchema = SchemaFactory.createForClass(Event);
