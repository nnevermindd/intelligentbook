const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * 验证用户是否登录的中间件
 * 从 Authorization 头中提取 Bearer token，验证并解析出用户信息
 */
const protect = async (req, res, next) => {
  let token;

  // 检查请求头中是否有 Authorization 字段，且以 Bearer 开头
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 提取 token（去掉 "Bearer " 前缀）
      token = req.headers.authorization.split(' ')[1];

      // 验证 token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 从数据库中查找该用户（不返回密码）
      req.user = await User.findById(decoded.id).select('-password');

      // 如果用户不存在（可能已被删除）
      if (!req.user) {
        return res.status(401).json({ message: '用户不存在' });
      }

      // 继续执行下一个中间件或路由处理函数
      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: '无效的 token' });
    }
  }

  // 如果没有 token
  if (!token) {
    return res.status(401).json({ message: '未授权，无 token' });
  }
};


// 区分普通用户和管理员（如教师）
const teacher = (req, res, next) => {
  if (req.user && req.user.role === 'teacher') {
    next();
  } else {
    res.status(403).json({ message: '需要教师权限' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: '需要管理员权限' });
  }
};

module.exports = { protect, teacher, admin };
