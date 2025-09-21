require('dotenv').config();
const jwt = require('jsonwebtoken');
const pwd = require('password-validator');
const bcrypt = require('bcryptjs');
const UserSchema = require('../model/user.js');
const jwt_secret = process.env.JWT_SECRET;