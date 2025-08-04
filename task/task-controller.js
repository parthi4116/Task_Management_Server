import Task from '../models/task-model.js';
import { sendResponse } from '../utils-function/utils-function.js';
import { Op } from 'sequelize';

//   Get all tasks with pagination & optional status filter
const getTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.body.page) || 1;
    const limit = parseInt(req.body.limit) || 10;
    const offset = (page - 1) * limit;
    const status = req.body.status;
    const searchKey = req.body.searchKey;


    const where = { UserId: req.userId };
    if (status) where.status = status;
    if (searchKey) {
      where[Op.or] = [
        { name: { [Op.like]: `%${searchKey.trim()}%` } },
        { status: { [Op.like]: `%${searchKey.trim()}%` } } // Optional
      ];
    };


    const tasks = await Task.findAll({
      // attributes: ['id', 'name', 'startDate'],
      where, limit, offset
    });
    let tempData = [];
    for (let index = 0; index < tasks.length; index++) {
      let taskData = {
        taskId: tasks[index].id,
        description: tasks[index].description,
        endDate: new Date(tasks[index].endDate),
        startDate: new Date(tasks[index].startDate),
        taskName: tasks[index].name,
        status: tasks[index].status
      }
      tempData.push(taskData)
    }
    sendResponse(res, 200, 'Tasks fetched', {
      tasks: tempData,
      totalPages: Math.ceil(tasks.count / limit),
    });
  } catch (err) {
    next(err);
  }
};

//   Create a new task
const createTask = async (req, res, next) => {
  try {
    const { name, description, startDate, endDate, totalTask, status } = req.body;

    const task = await Task.create({ name, description, startDate, endDate, status, UserId: req.userId, });

    const io = req.app.get('io');
    io.emit('taskCreated', task);

    sendResponse(res, 201, 'Task created', task);
  } catch (err) {
    next(err);
  }
};

//   Update a task
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ where: { id, UserId: req.userId } });

    if (!task) return sendResponse(res, 404, 'Task not found');

    await task.update(req.body);

    const io = req.app.get('io');
    io.emit('taskUpdated', task);

    sendResponse(res, 200, 'Task updated', task);
  } catch (err) {
    next(err);
  }
};

//  getTasks Delete a task
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ where: { id, UserId: req.userId } });

    if (!task) return sendResponse(res, 404, 'Task not found');

    await task.destroy();

    const io = req.app.get('io');
    io.emit('taskDeleted', id);

    sendResponse(res, 200, 'Task deleted');
  } catch (err) {
    next(err);
  }
};

export default { getTasks, createTask, updateTask, deleteTask, };