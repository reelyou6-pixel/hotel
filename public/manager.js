const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxjZfzzkEkcsGTbW_9AbhQ1HW7eKoqhytO52_A70tekUcOxYppKlX86_m8T1mytbEpKng/exec";

async function loadBookings(){
  try{
    const res = await fetch(WEB_APP_URL);
    const bookings = await res.json();
    renderBookings(bookings);
  } catch(e){
    console.error(e);
    document.getElementById("noData").textContent="❌ فشل التحميل";
  }
}

function renderBookings(list){
  const tbody = document.getElementById("bookingsBody");
  tbody.innerHTML="";
  if(!list.length){ 
    document.getElementById("noData").style.display="block"; 
    return; 
  } else document.getElementById("noData").style.display="none";

  list.forEach(b=>{
    const row = document.createElement("tr");
    row.innerHTML=`
      <td>${b.name}</td>
      <td>${b.email}</td>
      <td>${b.phone}</td>
      <td>${b.roomType}</td>
      <td>${b.rooms}</td>
      <td>${b.checkin}</td>
      <td>${b.checkout}</td>
      <td>${b.notes||"-"}</td>
    `;
    tbody.appendChild(row);
  });
}
const tableBody = document.querySelector('#bookingTable tbody');

function loadBookings(){
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  tableBody.innerHTML = '';
  bookings.forEach(b=>{
    const row = `<tr>
      <td>${b.name}</td>
      <td>${b.email}</td>
      <td>${b.phone}</td>
      <td>${b.roomType}</td>
      <td>${b.rooms}</td>
      <td>${b.checkin}</td>
      <td>${b.checkout}</td>
      <td>${b.notes}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

// تحميل البيانات عند فتح الصفحة
loadBookings();
document.getElementById('printBtn').addEventListener('click', ()=> window.print());
document.getElementById("searchInput").addEventListener("input", async e=>{
  const keyword = e.target.value.trim();
  const res = await fetch(WEB_APP_URL);
  const bookings = await res.json();
  renderBookings(bookings.filter(b=>b.name.includes(keyword)));
});

document.addEventListener("DOMContentLoaded", loadBookings);
