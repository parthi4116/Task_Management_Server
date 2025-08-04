const app = express();
import express from 'express'
import { taskRoutes, authRoutes } from './routes/global-router.js';
import errorHandler from './error-handler/error-handler.js'
import sequelize from './cofigs/config-db.js'
import cors from 'cors';

const PORT = 3000; // <-- directly using PORT here

// Middlewares
app.use(express.json());

app.use(cors());

// Routes
app.use('/api-v1/auth', authRoutes);
app.use('/api-v1/task', taskRoutes);

// Global error handler
app.use(errorHandler);

// Sync DB and start server
sequelize.sync({ force: false }) // Set `force: true` to drop and recreate tables
  .then(() => {
    console.log('SQLite DB connected and synced.');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
  });
