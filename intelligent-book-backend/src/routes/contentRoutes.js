const express = require('express');
const { protect, teacher } = require('../middleware/authMiddleware');
const { manageContent } = require('../controllers/contentController');

const router = express.Router();

// 教师才能访问的管理内容接口
router.route('/manage-content').post(protect, teacher, manageContent);

// 可以继续添加其他内容管理路由...
// router.route('/chapters').post(protect, teacher, createChapter);

module.exports = router;