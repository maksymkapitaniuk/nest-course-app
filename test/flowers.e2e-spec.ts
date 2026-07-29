import { AppModule } from '../src/app.module';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';

describe('FlowersController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleMixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleMixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('/flowers (GET)', () => {
    return request(app.getHttpServer())
      .get('/flowers')
      .expect(200)
      .expect([
        {
          id: 1,
          name: 'Rose',
          color: 'Red',
          price: 10,
          createdAt: '2026-07-28T20:52:07.190Z',
          updatedAt: '2026-07-28T20:52:07.190Z',
        },
        {
          id: 2,
          name: 'Lily',
          color: 'White',
          price: 12,
          createdAt: '2026-07-28T20:52:23.011Z',
          updatedAt: '2026-07-28T20:52:23.011Z',
        },
        {
          id: 3,
          name: 'Tulip',
          color: 'Yellow',
          price: 5,
          createdAt: '2026-07-28T20:52:45.691Z',
          updatedAt: '2026-07-28T20:52:45.691Z',
        },
      ]);
  });

  it('/flowers (POST)', () => {
    return request(app.getHttpServer())
      .post('/flowers')
      .send({
        name: 'Sunflower',
        color: 'Yellow',
        price: 8,
      })
      .expect(201)
      .expect((response) => {
        return (
          typeof response.body === 'object' &&
          'name' in response.body &&
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          response.body.name === 'Sunflower'
        );
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
