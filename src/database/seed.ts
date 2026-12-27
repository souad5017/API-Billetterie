import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module.js";
import { Model } from "mongoose";
import { Event } from "../events/schemas/event.schema.js";
import { getModelToken } from "@nestjs/mongoose";


const events = [
    {
        title: 'Tech Conference 2027',
        description: 'A conference about web development and technology.',
        date: new Date('2027-03-15'),
        location: 'Casablanca',
        categories: [
            { name: 'VIP', price: 500, capacity: 100 },
            { name: 'Standard', price: 200, capacity: 300 },
        ],
    },
    {
        title: 'Music Festival 2027',
        description: 'A music festival with different artists.',
        date: new Date('2027-04-20'),
        location: 'Rabat',
        categories: [
            { name: 'VIP', price: 400, capacity: 50 },
            { name: 'Standard', price: 150, capacity: 200 },
        ],
    },
];

async function seed() {
    const app = await NestFactory.createApplicationContext(AppModule)
    try {
        const eventModule = app.get<Model<Event>>(getModelToken(Event.name))

        for (const event of events) {
            await eventModule.updateOne(
                { title: event.title },
                { $setOnInsert: event },
                { upsert: true },
            )
        }
    console.log('seed completed')
    } finally {
        await app.close();
    }
}
