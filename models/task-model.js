
import User from './user-model.js';
import DataTypes from 'sequelize';
import sequelize from '../cofigs/config-db.js';

const Task = sequelize.define('Task', {
  name: DataTypes.STRING,
  description: DataTypes.TEXT,
  startDate: DataTypes.DATE,
  endDate: DataTypes.DATE,
  totalTask: DataTypes.INTEGER,
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending',
  },
  UserId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'tasks',
  timestamps: true,
});

// Relation
Task.belongsTo(User, { foreignKey: 'UserId' });
User.hasMany(Task, { foreignKey: 'UserId' });

export default Task;
