const User = require('../models/User');

// @desc    创建用户（根据当前用户角色限制可创建的角色）
// @route   POST /api/admin/users
// @access  Private/Teacher (但内部根据角色进一步限制)
exports.createUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // 基本验证
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: '请提供所有必填字段' });
    }

    // 检查角色是否合法
    if (!['student', 'teacher', 'admin'].includes(role)) {
      return res.status(400).json({ message: '角色必须是 student、teacher 或 admin' });
    }

    // 权限控制：当前用户可创建的角色映射
    const allowedRoles = {
      admin: ['student', 'teacher', 'admin'],
      teacher: ['student']
      // student 无法进入此接口（已被 protect + teacher 拦截）
    };

    const currentUserRole = req.user.role;
    if (!allowedRoles[currentUserRole]) {
      return res.status(403).json({ message: '您无权访问此接口' });
    }
    if (!allowedRoles[currentUserRole].includes(role)) {
      return res.status(403).json({ message: '您没有权限创建该角色的用户' });
    }

    // 检查用户名或邮箱是否已存在
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: '用户名或邮箱已被使用' });
    }

    // 创建用户（密码由模型钩子自动加密）
    const user = await User.create({ username, email, password, role });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    });
  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};