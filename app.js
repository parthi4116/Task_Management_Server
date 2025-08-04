import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';
import sequelize from './cofigs/config-db.js'; 
import { taskRoutes, authRoutes } from './routes/global-router.js';
import errorHandler from './error-handler/error-handler.js';

const app = express();
const server = http.createServer(app);

// Socket.io instance
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:4200', 
    methods: ['*']
  }
});

// Store io in app to use in controllers
app.set('io', io);

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use('/api-v1/auth', authRoutes);
app.use('/api-v1/task', taskRoutes);

// Global error handler
app.use(errorHandler);

// WebSocket listeners
io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

// Start server with DB
const PORT = 3000;
sequelize.sync({ force: false }).then(() => {
  console.log('Database synced.');
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Database connection failed:', err);
});
