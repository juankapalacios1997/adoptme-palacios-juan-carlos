import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Juan Carlos AdoptMe API',
      version: '1.0.0',
      description: 'API documentation for the Juan Carlos AdoptMe project',
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server',
      },
    ],
  },
  apis: [
    "/app/src/routes/**/*.js",
    "/app/src/app.js"
  ],
};

export const swaggerSpec = swaggerJsdoc(options);