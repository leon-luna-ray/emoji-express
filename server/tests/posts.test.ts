import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../app.ts';
import Post from '../models/Post.ts';
import { logInAs } from './helpers.ts';

const URL = '/api/v1/posts';
const calm = { name: 'calm', secondary: '', type: 'happy', level: 2, emoji: '😌' };

it('needs a login', async () => {
  await request(app).get(URL).expect(401);
  await request(app).post(URL).send(calm).expect(401);
});

describe('creating and listing', () => {
  it('saves a mood and lists the newest first', async () => {
    const { agent, user } = await logInAs();
    await Post.create({ ...calm, level: '2', name: 'older', userId: user.id, createdAt: new Date('2026-01-01') });

    const created = await agent.post(URL).send(calm).expect(201);
    expect(created.body).toMatchObject({ name: 'calm', emoji: '😌', userId: user.id });

    const { body } = await agent.get(URL).expect(200);
    expect(body.map(({ name }: { name: string }) => name)).toEqual(['calm', 'older']);
  });

  it('ignores a user id in the request', async () => {
    const { agent, user } = await logInAs();
    const other = await logInAs('other@example.com');

    const { body } = await agent.post(URL).send({ ...calm, userId: other.user.id }).expect(201);

    expect(body.userId).toBe(user.id);
  });

  it('rejects a mood without an emoji', async () => {
    const { agent } = await logInAs();
    await agent.post(URL).send({ name: 'calm' }).expect(400);
  });
});

describe('updating', () => {
  it('saves details but never changes the mood itself', async () => {
    const { agent } = await logInAs();
    const { body: post } = await agent.post(URL).send(calm);

    const { body } = await agent
      .patch(`${URL}/${post._id}`)
      .send({ note: 'Long walk', intensity: 4, tags: ['work', 'work'], name: 'angry' })
      .expect(200);

    expect(body).toMatchObject({ note: 'Long walk', intensity: 4, tags: ['work'], name: 'calm' });
  });

  it.each([
    ['nothing to change', {}],
    ['a note that is too long', { note: 'a'.repeat(281) }],
    ['an intensity out of range', { intensity: 6 }],
    ['an intensity that is not whole', { intensity: 2.5 }],
    ['an unknown tag', { tags: ['nope'] }],
    ['a note that is not text', { note: { $set: 1 } }],
  ])('rejects %s', async (_, changes) => {
    const { agent } = await logInAs();
    const { body: post } = await agent.post(URL).send(calm);

    await agent.patch(`${URL}/${post._id}`).send(changes).expect(400);
  });

  it('answers 404 for an id that is not valid', async () => {
    const { agent } = await logInAs();
    await agent.patch(`${URL}/nope`).send({ note: 'Hi' }).expect(404);
  });
});

it('deletes a mood', async () => {
  const { agent } = await logInAs();
  const { body: post } = await agent.post(URL).send(calm);

  await agent.delete(`${URL}/${post._id}`).expect(200);

  expect(await Post.countDocuments()).toBe(0);
  await agent.delete(`${URL}/${post._id}`).expect(404);
});

it("keeps one user's moods away from another", async () => {
  const owner = await logInAs();
  const { body: post } = await owner.agent.post(URL).send({ ...calm });
  const { agent: stranger } = await logInAs('stranger@example.com');

  expect((await stranger.get(URL)).body).toEqual([]);
  await stranger.patch(`${URL}/${post._id}`).send({ note: 'Mine now' }).expect(404);
  await stranger.delete(`${URL}/${post._id}`).expect(404);

  const saved = await Post.findById(post._id);
  expect(saved).not.toBeNull();
  expect(saved?.note).toBeUndefined();
});
