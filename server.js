const express = require('express');
const cors = require('cors');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 获取服务器环境信息的函数
function getServerInfo() {
  const networkInterfaces = os.networkInterfaces();
  let ipAddress = '';

  // 获取IPv4地址
  Object.keys(networkInterfaces).forEach(interfaceName => {
    networkInterfaces[interfaceName].forEach(interface => {
      if (interface.family === 'IPv4' && !interface.internal) {
        ipAddress = interface.address;
      }
    });
  });

  return {
    platform: os.platform(),
    arch: os.arch(),
    hostname: os.hostname(),
    totalMemory: Math.round(os.totalmem() / (1024 * 1024 * 1024) * 100) / 100, // GB
    freeMemory: Math.round(os.freemem() / (1024 * 1024 * 1024) * 100) / 100, // GB
    uptime: Math.round(os.uptime() / 3600 * 100) / 100, // 小时
    loadAverage: os.loadavg(),
    cpus: os.cpus().length,
    ipAddress: ipAddress,
    timestamp: new Date().toISOString()
  };
}

// API路由 - 获取服务器信息
app.get('/api/server-info', (req, res) => {
  try {
    const serverInfo = getServerInfo();
    res.json({
      success: true,
      data: serverInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取服务器信息失败',
      error: error.message
    });
  }
});

// 根路由 - 提供前端页面
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`API接口: http://localhost:${PORT}/api/server-info`);
});

module.exports = app;