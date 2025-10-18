// manage.js
const tableBody = document.querySelector("#bookingsTable tbody");
const editModal = document.getElementById("editModal");
const closeBtn = document.querySelector(".close");
const saveBtn = document.getElementById("saveEdit");
let currentBookingId = null;
// جلب الحجوزات عند تحميل الصفحة
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// عرض الحجوزات في الجدول
function renderTable(list) {
  const tableBody = document.getElementById("reservationsBody");
  tableBody.innerHTML = "";
  list.forEach((b, index) => {
    const row = document.createElement("tr");
    row.dataset.index = index;
    row.innerHTML = `
      <td>${b.name}</td>
      <td>${b.email}</td>
      <td>${b.phone}</td>
      <td>${b.roomType}</td>
      <td>${b.rooms}</td>
      <td>${b.checkin}</td>
      <td>${b.checkout}</td>
      <td class="actions">
        <button class="edit-btn">✏</button>
        <button class="delete-btn">🗑</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// إضافة حجز جديد
function addBooking(booking) {
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  renderTable(bookings);
}

// عند فتح الصفحة
renderTable(bookings);
