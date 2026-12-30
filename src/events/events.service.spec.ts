
import { Test } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';

import { EventsService } from './events.service.js';
import { Event } from './schemas/event.schema.js';

describe('EventsService', () => {
  let service: EventsService;

  const mockEventModel: any = jest.fn();

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        EventsService,
        {
          provide: getModelToken(Event.name),
          useValue: mockEventModel,
        },
      ],
    }).compile();

    service = module.get<EventsService>(EventsService);

    jest.clearAllMocks();
  });

  // 1. Create Event
  it('should create an event', async () => {
    const eventData = {
      title: 'Concert',
      date: new Date('2027-03-15'),
      location: 'Casablanca',
      categories: [],
    };

    const save = jest.fn().mockResolvedValue(eventData);

    mockEventModel.mockImplementation(() => ({
      save,
    }));

    const result = await service.create(eventData as any);

    expect(result).toEqual(eventData);
    expect(save).toHaveBeenCalled();
  });

  // 2. Find Events
  it('should return events', async () => {
    const events = [{ title: 'Concert' }];

    mockEventModel.find = jest.fn().mockReturnValue({
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockResolvedValue(events),
    });

    mockEventModel.countDocuments = jest.fn().mockResolvedValue(1);

    const result = await service.findAll({
      page: 1,
      limit: 10,
    });

    expect(result.data).toEqual(events);
  });

  // 3. Event Not Found
  it('should throw NotFoundException', async () => {
    mockEventModel.findById = jest.fn().mockResolvedValue(null);

    await expect(
      service.getById('507f1f77bcf86cd799439011'),
    ).rejects.toThrow(NotFoundException);
  });
});
