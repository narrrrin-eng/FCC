
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// รองรับข้อมูลที่ส่งมาจากฟอร์มและ JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// เปิดหน้าเว็บไซต์หลัก
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'first project.html'));
});

// เริ่มเซิร์ฟเวอร์
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
