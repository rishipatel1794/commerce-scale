import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

const app = createApp();

describe('Health API', () => {
	it('should return HTTP 200', async () => {
		const response = await request(app).get('/api/v1/health');

		expect(response.status).toBe(200);
		expect(response.body.status).toBe('ok');
	});

	it('should return HTTP 404 for unknown routes', async () => {
		const response = await request(app).get('/unknown');

		expect(response.status).toBe(404);
	});
});
