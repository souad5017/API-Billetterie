
import { Test } from '@nestjs/testing';
import { ValidationPipe } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import request from 'supertest';

import { EventsController } from '../src/events/events.controller.js';
import { EventsService } from '../src/events/events.service.js';
import { Event } from '../src/events/schemas/event.schema.js';

describe('Events API', () => {
  let app: any;

  const mockEventModel: any = jest.fn();

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [EventsController],
      providers: [
        EventsService,
        {
          provide: getModelToken(Event.name),
          useValue: mockEventModel,
        },
      ],
    }).compile();

    app = module.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // 1. Valid POST
  it('should create an event', async () => {
    const eventData = {
      title: 'Concert',
      date: '2027-03-15',
      location: 'Casablanca',
      categories: [],
    };

    mockEventModel.mockImplementationOnce(() => ({
      save: jest.fn().mockResolvedValue(eventData),
    }));

    await request(app.getHttpServer())
      .post('/events')
      .send(eventData)
      .expect(201);
  });

  // 2. Invalid POST
  it('should reject invalid event data', async () => {
    await request(app.getHttpServer())
      .post('/events')
      .send({
        title: '',
      })
      .expect(400);
  });

  // 3. Invalid ID
  it('should reject invalid ID', async () => {
    await request(app.getHttpServer())
      .get('/events/123')
      .expect(400);
  });

  // 4. Event Not Found
  it('should return 404 when event does not exist', async () => {
    mockEventModel.findById = jest.fn().mockResolvedValue(null);

    await request(app.getHttpServer())
      .get('/events/507f1f77bcf86cd799439011')
      .expect(404);
  });
});
