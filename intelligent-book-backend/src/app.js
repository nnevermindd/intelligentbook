const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes'); // 导入用户路由
const contentRoutes = require('./routes/contentRoutes'); // 导入内容路由
const adminRoutes = require('./routes/adminRoutes'); // 导入管理员路由

dotenv.config();          // 加载环境变量
connectDB();              // 连接数据库

const app = express();

// 中间件
app.use(cors());           // 允许跨域请求
app.use(express.json());   // 解析 JSON 请求体
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes); // 使用 auth 路由
app.use('/api/users', userRoutes); // 使用用户路由
app.use('/api/content', contentRoutes); // 使用内容路由
app.use('/api/admin', adminRoutes); // 使用管理员路由

// 路由占位（稍后添加）
app.get('/', (req, res) => {
  res.send('API is running...');
});

module.exports = app;