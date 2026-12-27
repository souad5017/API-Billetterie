
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { Event } from './schemas/event.schema.js';

describe('EventsService', () => {
  let service: EventsService;

  const mockEventModel = {
    create: jest.fn(),
    find: jest.fn(),
    findById: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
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

  describe('create', () => {
    it('should create an event', async () => {
      const eventData = {
        title: 'Tech Conference',
        description: 'Technology event',
        date: new Date('2027-03-15'),
        location: 'Casablanca',
        categories: [
          { name: 'VIP', price: 500, capacity: 100 },
        ],
      };

      mockEventModel.create.mockResolvedValue(eventData);

      const result = await service.create(eventData);

      expect(result).toEqual(eventData);
      expect(mockEventModel.create).toHaveBeenCalledWith(eventData);
    });
  });

  describe('findAll', () => {
    it('should return filtered events', async () => {
      const events = [
        { title: 'Tech Conference', location: 'Casablanca' },
      ];

      const mockQuery = {
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockResolvedValue(events),
      };

      mockEventModel.find.mockReturnValue(mockQuery);

      // Adapt this call to your actual findAll DTO
      const result = await service.findAll({ page: 1, limit: 10 });

      expect(result).toBeDefined();
      expect(mockEventModel.find).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should throw NotFoundException when event does not exist', async () => {
      mockEventModel.findById.mockResolvedValue(null);

      await expect(
        service.getById('507f1f77bcf86cd799439011'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
