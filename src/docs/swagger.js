const swaggerJsdoc = require('swagger-jsdoc');


const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Auth & User Management API',
            version: '1.0.0',
            description: 'Authentication and user management endpoints'
        },
        servers: [
            { url: process.env.FRONTEND_URL || 'http://localhost:3000', description: 'Frontend' },
            { url: `http://localhost:${process.env.PORT || 4000}`, description: 'Local API' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{ bearerAuth: [] }]
    },
    apis: [] // no JSDoc scanning; we build paths below
};


const swaggerSpec = swaggerJsdoc(options);


// Add paths manually for clarity
swaggerSpec.paths = swaggerSpec.paths || {};

swaggerSpec.paths['/api/auth/register'] = {
    post: {
        tags: ['Auth'],
        summary: 'Register a new user',
        requestBody: {
            required: true,
            content: {
                'application/json': {
                    schema: {
                        type: 'object',
                        properties: {
                            email: { type: 'string', format: 'email' },
                            password: { type: 'string' },
                            name: { type: 'string' }
                        },
                        required: ['email', 'password']
                    }
                }
            }
        },
        responses: {
            '201': { description: 'User created' },
            '400': { description: 'Bad Request' }
        }
    }
};


swaggerSpec.paths['/api/auth/login'] = {
    post: {
        tags: ['Auth'],
        summary: 'Log in and receive access + refresh tokens',
        requestBody: {
            required: true,
            content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string' }, password: { type: 'string' } }, required: ['email', 'password'] } } }
        },
        responses: { '200': { description: 'Tokens' }, '401': { description: 'Unauthorized' } }
    }
};


swaggerSpec.paths['/api/auth/refresh'] = {
    post: {
        tags: ['Auth'],
        summary: 'Rotate refresh token and get a new access token',
        requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { token: { type: 'string' } }, required: ['token'] } } } },
        responses: { '200': { description: 'New tokens' }, '401': { description: 'Invalid token' } }
    }
};


swaggerSpec.paths['/api/auth/forgot-password'] = {
    post: {
        tags: ['Auth'],
        summary: 'Request password reset email',
        requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string' } }, required: ['email'] } } } },
        responses: { '200': { description: 'OK' } }
    }
};


swaggerSpec.paths['/api/auth/reset-password'] = {
    post: {
        tags: ['Auth'],
        summary: 'Reset password with token',
        requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { id: { type: 'string' }, token: { type: 'string' }, password: { type: 'string' } }, required: ['id', 'token', 'password'] } } } },
        responses: { '200': { description: 'OK' }, '400': { description: 'Invalid token' } }
    }
};


swaggerSpec.paths['/api/auth/me'] = {
    get: {
        tags: ['Auth'],
        summary: 'Get current user',
        security: [{ bearerAuth: [] }],
        responses: {
            '200': { description: 'User object' },
            '401': { description: 'Unauthorized' }
        }
    }
};

module.exports = swaggerSpec;