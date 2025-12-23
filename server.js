/**
 * Express 開發伺服器
 * 用於提供靜態檔案和 Mock API
 */

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// 解析 JSON
app.use(express.json());

// 提供靜態檔案
app.use('/styles', express.static(path.join(__dirname, 'src/styles')));
app.use('/components', express.static(path.join(__dirname, 'src/components')));
app.use('/map', express.static(path.join(__dirname, 'src/map')));

// Mock API：提供任務資料
app.get('/api/tasks', (req, res) => {
  try {
    const tasksPath = path.join(__dirname, 'src/mock/tasks.json');
    const tasksData = fs.readFileSync(tasksPath, 'utf8');
    const tasks = JSON.parse(tasksData);
    
    res.json(tasks);
  } catch (error) {
    console.error('讀取任務資料時發生錯誤：', error);
    res.status(500).json({ error: '無法讀取任務資料' });
  }
});

// 主頁面
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(`365GeoWork 展示模組已啟動`);
  console.log(`=================================`);
  console.log(`伺服器運行於：http://localhost:${PORT}`);
  console.log(`請在瀏覽器中開啟上述網址`);
  console.log(`=================================`);
});

