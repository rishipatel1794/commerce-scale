import express from 'express';
import healthRouter from './routes/health.routes.js';

export function createApp() {
	const app = express();

	app.use(express.json());

	app.use('/api/v1/health', healthRouter);

	app.use((_req, res) => {
		res.status(404).json({
			message: 'Route not found!!',
		});
	});

	return app;
}
