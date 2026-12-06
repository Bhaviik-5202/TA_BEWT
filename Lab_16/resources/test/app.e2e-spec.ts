import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/student CRUD (static array 1)', async () => {
    const listRes = await request(app.getHttpServer()).get('/student').expect(200);
    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBeGreaterThanOrEqual(3);

    const created = await request(app.getHttpServer())
      .post('/student')
      .send({ name: 'Neha', age: 20 })
      .expect(201);
    expect(created.body.name).toBe('Neha');
  });

  it('/faculty CRUD (static array 2)', async () => {
    const listRes = await request(app.getHttpServer()).get('/faculty').expect(200);
    expect(listRes.body.length).toBe(3);

    const created = await request(app.getHttpServer())
      .post('/faculty')
      .send({ name: 'Prof. Amit Dave', department: 'IT', designation: 'Lecturer' })
      .expect(201);
    expect(created.body.id).toBe(4);

    await request(app.getHttpServer())
      .put('/faculty/4')
      .send({ designation: 'Assistant Professor' })
      .expect(200);

    await request(app.getHttpServer()).delete('/faculty/4').expect(200);
  });

  it('/product CRUD (static array 3)', async () => {
    const listRes = await request(app.getHttpServer()).get('/product').expect(200);
    expect(listRes.body.length).toBe(3);

    const created = await request(app.getHttpServer())
      .post('/product')
      .send({ name: 'Webcam', price: 3200, category: 'Accessories' })
      .expect(201);
    expect(created.body.id).toBe(4);

    await request(app.getHttpServer())
      .put('/product/4')
      .send({ price: 2999 })
      .expect(200);

    await request(app.getHttpServer()).delete('/product/4').expect(200);
  });

  afterEach(async () => {
    await app.close();
  });
});
