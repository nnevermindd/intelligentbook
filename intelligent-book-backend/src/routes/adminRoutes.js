const express = require('express');
const { protect, teacher } = require('../middleware/authMiddleware');
const { createUser } = require('../controllers/adminController');

const router = express.Router();

// 只验证登录，不验证权限
router.use(protect); 

// 创建用户
router.post('/users', createUser);

// 后续可以添加其他管理员接口，如删除用户、查看所有用户等

module.exports = router;