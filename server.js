const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables first
dotenv.config();

const { connectToDatabase } = require('./src/database/connect');
const eventsRoutes = require('./src/routes/events');
const registrationsRoutes = require('./src/routes/registrations');
const usersRoutes = require('./src/routes/users');

// Import Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Root route - serves HTML with API info
app.get('/', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>EventHub API</title>
    </head>
    <body>
      <h1>EventHub API</h1>
      <p>Backend service for event management platform</p>
      <br>
      <a href="/api-docs">API Documentation</a>
    </body>
    </html>
  `;
  
  res.send(html);
});

// Swagger API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API Routes
app.use('/users', usersRoutes);
app.use('/events', eventsRoutes);
app.use('/registrations', registrationsRoutes);

// Start server
const start = async () => {
  try {
    await connectToDatabase();
    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`);
      console.log(`📚 Swagger docs available at http://localhost:${port}/api-docs`);
    });
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB', error);
    process.exit(1);
  }
};

start();