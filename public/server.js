// server.js
const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args)); // يدعم Node.js الحديثة
const app = express();
const port = 3000;

// السماح بالوصول لملفات HTML/JS/CSS من مجلد public
app.use(express.static('public'));

// مسار لجلب البيانات من Google Sheets Web App
app.get('/bookings', async (req, res) => {
  try {
    const sheetURL = "YOUR_WEB_APP_URL_HERE"; // ضع رابط Web App هنا
    const response = await fetch(sheetURL);
    const data = await response.json();
    res.json(data); // إرسال البيانات للصفحة
  } catch (err) {
    console.error("خطأ في الاتصال بالخادم:", err);
    res.status(500).json({ error: "فشل الاتصال بالخادم" });
  }
});


// 👇 السماح بقراءة بيانات JSON و URL-encoded من العميل
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 👇 السماح بالوصول لملفات HTML/JS/CSS من مجلد public
app.use(express.static(path.join(__dirname, 'public')));

// 👇 مسار لجلب البيانات من Google Sheets Web App
app.get('/bookings', async (req, res) => {
  try {
    const sheetURL = "YOUR_WEB_APP_URL_HERE"; // ضع رابط Web App هنا
    const response = await fetch(sheetURL);
    const data = await response.json();
    res.json(data); // إرسال البيانات للصفحة
  } catch (err) {
    console.error("خطأ في الاتصال بالخادم:", err);
    res.status(500).json({ error: "فشل الاتصال بالخادم" });
  }
});

// 👇 مثال على استقبال بيانات من العميل
app.post('/submit', (req, res) => {
  console.log('Data received from client:', req.body);
  res.json({ status: 'success', received: req.body });
});

// 👇 تشغيل السيرفر على كل العناوين
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Access locally: http://192.168.1.29:${PORT}`);
});