const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// جلب البيانات من الملف
function readBookings() {
  if (!fs.existsSync("bookings.json")) return [];
  const data = fs.readFileSync("bookings.json");
  return JSON.parse(data);
}

// حفظ البيانات في الملف
function saveBookings(bookings) {
  fs.writeFileSync("bookings.json", JSON.stringify(bookings, null, 2));
}

let bookings = readBookings();

// جلب الحجوزات
app.get("/api/bookings", (req, res) => res.json(bookings));

// إضافة حجز جديد
app.post("/api/bookings", (req, res) => {
  const newBooking = { id: Date.now(), ...req.body };
  bookings.push(newBooking);
  saveBookings(bookings);
  res.json(newBooking);
});

// تعديل حجز
app.put("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  bookings = bookings.map(b => b.id === id ? { ...b, ...req.body } : b);
  saveBookings(bookings);
  res.json({ success: true });
});

// حذف حجز
app.delete("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  bookings = bookings.filter(b => b.id !== id);
  saveBookings(bookings);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
