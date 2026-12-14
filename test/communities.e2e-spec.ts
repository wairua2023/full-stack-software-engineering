import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Technology Club',
        description: 'A place for technology enthusiasts',
        type: 'Technology',
      })
      .expect(201);

    expect(response.body).toMatchObject({
      name: 'Technology Club',
      description: 'A place for technology enthusiasts',
      type: 'Technology',
    });
    expect(response.body.id).toEqual(expect.any(String));
    expect(response.body.createdAt).toEqual(expect.any(String));
  });

  it('GET /api/communities lists communities and supports name search', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Nairobi Developers',
        description: 'Software developers in Nairobi',
        type: 'Technology',
      })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Book Readers',
        description: 'A reading group',
        type: 'Hobby',
      })
      .expect(201);

    const all = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);
    expect(all.body).toHaveLength(2);

    const filtered = await request(app.getHttpServer())
      .get('/api/communities?name=NAIROBI')
      .expect(200);
    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].name).toBe('Nairobi Developers');
  });

  it('GET /api/communities/:id returns a community by ID', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Design Circle',
        description: 'Design discussions',
        type: 'Creative',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);

    expect(response.body.id).toBe(created.body.id);
    expect(response.body.name).toBe('Design Circle');
  });

  it('GET /api/communities/:id returns 404 when the community is missing', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/not-a-real-id')
      .expect(404);
  });

  it('POST /api/communities rejects missing required fields', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Incomplete community' })
      .expect(400);
  });
});
