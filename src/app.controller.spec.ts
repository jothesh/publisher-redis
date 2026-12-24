import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;
  const appService = {
    getHello: jest.fn(),
    publishEvent: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    appService.getHello.mockResolvedValue('Hello from Redis');

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: appService,
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('getHello', () => {
    it('returns the greeting from the service', async () => {
      await expect(appController.getHello()).resolves.toBe('Hello from Redis');
      expect(appService.getHello).toHaveBeenCalledTimes(1);
    });
  });
});
