import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('StudentController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/students (GET)', () => {
    return request(app.getHttpServer())
      .get('/students')
      .expect(200)
      .expect([
        { id: 1, name: 'Bhavik', age: 20 },
        { id: 2, name: 'Ashish', age: 21 },
      ]);
  });

  it('/students/:id (GET)', () => {
    return request(app.getHttpServer())
      .get('/students/1')
      .expect(200)
      .expect({ id: 1, name: 'Bhavik', age: 20 });
  });

  it('/students (POST)', async () => {
    const newStudent = { id: 3, name: 'Raj', age: 22 };
    await request(app.getHttpServer())
      .post('/students')
      .send(newStudent)
      .expect(201)
      .expect(newStudent);

    await request(app.getHttpServer())
      .get('/students/3')
      .expect(200)
      .expect(newStudent);
  });

  it('/students/:id (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/students/1')
      .send({ name: 'Karan' })
      .expect(200)
      .expect({ id: 1, name: 'Karan', age: 20 });
  });

  it('/students/:id (DELETE)', async () => {
    await request(app.getHttpServer())
      .delete('/students/1')
      .expect(200)
      .expect('Student deleted successfully');

    const res = await request(app.getHttpServer()).get('/students').expect(200);
    expect(res.body).toEqual([{ id: 2, name: 'Ashish', age: 21 }]);
  });
});
