const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getUserProfile } = require('../controllers/userController');
console.log(getUserProfile); // 如果打印出 [AsyncFunction: getUserProfile] 则正常，如果打印 undefined 则导入有问题

const router = express.Router();

// 所有用户相关路由都需要保护
router.route('/profile').get(protect, getUserProfile);

module.exports = router;