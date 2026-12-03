import { Hono } from 'hono';


type Bindings = {
	portfolio_contact_db: D1Database;
	CONTACT_RATE_LIMITER: RateLimit;
};

const contact = new Hono<{ Bindings: Bindings }>();

contact.post('/', async (c) => {

    
	try {
		// Rate limiting: 5 requests per minute per IP
		const ipAddress = c.req.header('cf-connecting-ip') || 'local';

		const { success } = await c.env.CONTACT_RATE_LIMITER.limit({
			key: ipAddress,
		});

		if (!success) {
			return c.json(
				{
					success: false,
					message: 'Too many requests. Please try again later.',
				},
				429,
			);
		}
        
		let body: unknown;

		try {
			body = await c.req.json();
		} catch {
			return c.json(
				{
					success: false,
					message: 'Invalid JSON request body',
				},
				400,
			);
		}

		if (typeof body !== 'object' || body === null || Array.isArray(body)) {
			return c.json(
				{
					success: false,
					message: 'Request body must be a valid JSON object',
				},
				400,
			);
		}

		const { name, email, subject, message, website } = body as Record<string, unknown>;

		// Honeypot spam protection
		if (typeof website === 'string' && website.trim() !== '') {
			return c.json(
				{
					success: false,
					message: 'Spam submission detected',
				},
				400,
			);
		}

		// Validate required fields and data types
		if (typeof name !== 'string' || typeof email !== 'string' || typeof subject !== 'string' || typeof message !== 'string') {
			return c.json(
				{
					success: false,
					message: 'All fields are required and must be valid strings',
				},
				400,
			);
		}

		// Remove unnecessary whitespace
		const cleanName = name.trim();
		const cleanEmail = email.trim();
		const cleanSubject = subject.trim();
		const cleanMessage = message.trim();

		// Reject empty values
		if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
			return c.json(
				{
					success: false,
					message: 'Fields cannot contain only whitespace',
				},
				400,
			);
		}

		// Validate email
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailRegex.test(cleanEmail)) {
			return c.json(
				{
					success: false,
					message: 'Please provide a valid email address',
				},
				400,
			);
		}

		// Validate field lengths
		if (cleanName.length > 100 || cleanEmail.length > 254 || cleanSubject.length > 150 || cleanMessage.length > 5000) {
			return c.json(
				{
					success: false,
					message: 'One or more fields exceed the allowed length',
				},
				400,
			);
		}

		// Insert into D1 database
		const result = await c.env.portfolio_contact_db
			.prepare(
				`
                INSERT INTO contacts (name, email, subject, message)
                VALUES (?, ?, ?, ?)
            `,
			)
			.bind(cleanName, cleanEmail, cleanSubject, cleanMessage)
			.run();

		if (!result.success) {
			throw new Error('Database insertion failed');
		}

		return c.json(
			{
				success: true,
				message: 'Your message has been submitted successfully!',
			},
			201,
		);
	} catch (error) {
		console.error('Contact submission error:', error);

		return c.json(
			{
				success: false,
				message: 'Unable to submit your message. Please try again.',
			},
			500,
		);
	}
});

export default contact;
