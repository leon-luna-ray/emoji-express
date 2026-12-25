import request from 'supertest';
import { expect, it } from 'vitest';
import app from '../app.ts';
import { logInAs } from './helpers.ts';

const URL = '/api/v1/user/favorites';

it('needs a login', async () => {
  await request(app).get(URL).expect(401);
});

it('starts with the default favorites', async () => {
  const { agent } = await logInAs();
  const { body } = await agent.get(URL).expect(200);
  expect(body.favorites).toEqual(['calm', 'happy', 'excited', 'tired', 'stressed', 'anxious']);
});

it('saves favorites in order, without duplicates', async () => {
  const { agent } = await logInAs();

  await agent.put(URL).send({ favorites: ['proud', 'calm', 'proud'] }).expect(200);

  const { body } = await agent.get(URL);
  expect(body.favorites).toEqual(['proud', 'calm']);
});

it.each([
  ['a missing list', undefined],
  ['a name that is not text', [1]],
  ['an empty name', ['']],
  ['too many names', Array.from({ length: 61 }, (_, index) => `mood ${index}`)],
])('rejects %s', async (_, favorites) => {
  const { agent } = await logInAs();
  await agent.put(URL).send({ favorites }).expect(400);
});
