import { createApp } from './app.js';

const app = createApp();

const PORT = 4000;
const HOST = '127.0.0.1';

app.listen(PORT, HOST, () => {
	console.log(`Commerce Scale API is running on http://${HOST}:${PORT}`);
});
