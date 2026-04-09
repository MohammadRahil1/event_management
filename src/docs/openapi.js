const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Event Booking System API',
    version: '1.0.0',
    description: 'Backend API for user auth, event management, and bookings.',
  },
  servers: [{ url: 'http://localhost:3000/api' }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  paths: {
    '/register': {
      post: {
        summary: 'Register user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 6 },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'User registered' },
        },
      },
    },
    '/login': {
      post: {
        summary: 'User login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Login success' },
        },
      },
    },
    '/events': {
      get: {
        summary: 'List events',
        parameters: [
          { name: 'start', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: 'end', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1 } },
        ],
        responses: { 200: { description: 'Events fetched' } },
      },
      post: {
        summary: 'Create event (admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'date', 'capacity'],
                properties: {
                  name: { type: 'string' },
                  date: { type: 'string', format: 'date' },
                  capacity: { type: 'integer', minimum: 1 },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Event created' } },
      },
    },
    '/events/{id}': {
      put: {
        summary: 'Update event (admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Event updated' } },
      },
      delete: {
        summary: 'Delete event (admin)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Event deleted' } },
      },
    },
    '/events/{eventId}/book': {
      post: {
        summary: 'Book event seats',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'eventId', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  seats: { type: 'integer', minimum: 1, default: 1 },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Booking created' } },
      },
    },
    '/bookings/export': {
      get: {
        summary: 'Export bookings as CSV (admin)',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'CSV file' } },
      },
    },
  },
};

module.exports = openApiSpec;
