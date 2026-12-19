const jwt = require('jsonwebtoken');

exports.generateAccessToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRE || '15m' });
};

exports.generateRefreshToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' });
};

exports.generateResetToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_RESET_SECRET, { expiresIn: process.env.JWT_RESET_EXPIRE || '10m' });
};

exports.verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};

exports.verifyResetToken = (token) => {
  return jwt.verify(token, process.env.JWT_RESET_SECRET);
};
