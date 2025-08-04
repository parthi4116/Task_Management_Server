
import express from 'express';
import TaskController from '../task/task-controller.js';
import jwtAuth from '../middleware/jwtAuth.js';

const router = express.Router();

router.post('/list', jwtAuth, TaskController.getTasks);
router.post('/create', jwtAuth, TaskController.createTask);
router.put('/:id', jwtAuth, TaskController.updateTask);
router.delete('/:id', jwtAuth, TaskController.deleteTask);

 export default router;
