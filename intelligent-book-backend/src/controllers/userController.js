const User = require('../models/User');

// @desc    获取当前登录用户的信息
// @route   GET /api/users/profile
// @access  Private
exports.getUserProfile = async (req, res) => {
  try {
    // req.user 已经在中间件中设置，直接返回即可
    res.json(req.user);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};