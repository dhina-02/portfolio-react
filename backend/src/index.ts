import { Hono } from 'hono';
import { cors } from 'hono/cors';
import contact from './routes/contact';

const app = new Hono();

app.use(
	'/api/*',
	cors({
		origin: ['http://localhost:5173', 'https://portfolio-react.dhina.workers.dev'],
		allowMethods: ['POST', 'OPTIONS'],
		allowHeaders: ['Content-Type'],
	}),
);

app.get('/', (c) => {
	return c.text('Portfolio API is running!');
});

app.route('/api/contact', contact);

export default app;
