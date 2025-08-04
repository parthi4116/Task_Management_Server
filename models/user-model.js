import DataTypes from 'sequelize';
import sequelize from '../cofigs/config-db.js';

const User = sequelize.define('User', {
  name: DataTypes.STRING,
  email: {
    type: DataTypes.STRING,
    unique: true,
  },
  mobile: DataTypes.STRING,
  password: DataTypes.STRING,
  country: DataTypes.STRING,
  city: DataTypes.STRING,
  state: DataTypes.STRING,
  gender: DataTypes.STRING,
}, {
  tableName: 'users',
  timestamps: true,
});

 export default User;
