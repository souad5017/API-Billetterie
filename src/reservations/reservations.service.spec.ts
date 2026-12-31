
import { Test } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { BadRequestException } from '@nestjs/common';

import { ReservationsService } from './reservations.service.js';
import { Reservation } from './schemas/reservation.schema.js';
import { Event } from '../events/schemas/event.schema.js';

describe('ReservationsService', () => {
  let service: ReservationsService;

  const mockReservationModel = {
    create: jest.fn(),
  };

  const mockEventModel = {
    findById: jest.fn(),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        ReservationsService,
        {
          provide: getModelToken(Reservation.name),
          useValue: mockReservationModel,
        },
        {
          provide: getModelToken(Event.name),
          useValue: mockEventModel,
        },
      ],
    }).compile();

    service = module.get<ReservationsService>(ReservationsService);

    jest.clearAllMocks();
  });

  // 1. Valid Reservation
  it('should create a reservation', async () => {
    const event = {
      _id: '123',
      categories: [
        { name: 'VIP', price: 100, capacity: 10 },
      ],
      save: jest.fn(),
    };

    mockEventModel.findById.mockResolvedValue(event);

    mockReservationModel.create.mockResolvedValue({
      quantity: 2,
      category: 'VIP',
    });

    const result = await service.create({
      event: '123',
      category: 'VIP',
      quantity: 2,
    } as any);

    expect(result.reservation).toBeDefined();
  });

  // 2. Decrease Stock
  it('should decrease stock after reservation', async () => {
    const event = {
      _id: '123',
      categories: [
        { name: 'VIP', price: 100, capacity: 10 },
      ],
      save: jest.fn(),
    };

    mockEventModel.findById.mockResolvedValue(event);

    mockReservationModel.create.mockResolvedValue({
      quantity: 2,
    });

    await service.create({
      event: '123',
      category: 'VIP',
      quantity: 2,
    } as any);

    expect(event.categories[0].capacity).toBe(8);
  });

  // 3. Insufficient Stock
  it('should reject reservation when stock is insufficient', async () => {
    const event = {
      _id: '123',
      categories: [
        { name: 'VIP', price: 100, capacity: 2 },
      ],
      save: jest.fn(),
    };

    mockEventModel.findById.mockResolvedValue(event);

    await expect(
      service.create({
        event: '123',
        category: 'VIP',
        quantity: 5,
      } as any),
    ).rejects.toThrow(BadRequestException);

    expect(mockReservationModel.create).not.toHaveBeenCalled();
  });
});
