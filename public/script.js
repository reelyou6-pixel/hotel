const form = document.getElementById('bookingForm');
const modal = document.getElementById('successModal');

form.addEventListener('submit', async function(event) {
  event.preventDefault();

  const bookingData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    roomType: document.getElementById('room-type').value,
    rooms: document.getElementById('rooms').value,
    checkin: document.getElementById('checkin').value,
    checkout: document.getElementById('checkout').value,
  };

  try {
    const response = await fetch('http://localhost:4000/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });

    if (!response.ok) throw new Error('حدث خطأ أثناء الحجز');

    modal.style.display = "flex";
    form.reset();

  } catch (error) {
    alert(error.message);
  }
});

const closeBtn = document.querySelector('.close');
closeBtn.addEventListener('click', () => modal.style.display = "none");
window.addEventListener('click', (event) => {
  if (event.target === modal) modal.style.display = "none";
});
