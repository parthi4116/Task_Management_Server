import User from '../models/user-model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { sendResponse } from '../utils-function/utils-function.js';
import JWT_SECRET from '../constants/constants.js';

const register = async (req, res, next) => {
  try {
    const { name, email, mobile, password, country, city, state, gender } = req.body;

    // 1. Check required fields
    if (!name || !email || !password || !mobile || !country || !city || !state || !gender) {
      return sendResponse(res, 400, 'Name, Email, Password, Mobile, Country, City, State and Gender are required');
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return sendResponse(res, 400, 'Email already registered');
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create user
    const user = await User.create({ name, email, mobile, password: hashedPassword, country, city, state, gender });

    // 5. Send response
    sendResponse(res, 200, 'User registered successfully', {
      id: user.id,
      name: user.name,
      email: user.email,
    });

  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendResponse(res, 400, 'Email and Password  required');
    };

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return sendResponse(res, 400, 'User Not Found');
    };

    const userpwd = (await bcrypt.compare(password, user.password));

    if (!userpwd) {
      return sendResponse(res, 400, 'Invalid credentials');
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1d' });

    sendResponse(res, 200, 'Login successful', { token: token, userId: user.id, userDto: user });
  } catch (err) {
    next(err);
  }
};
export default { register, login, };