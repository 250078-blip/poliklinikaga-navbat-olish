const queueForm = document.getElementById("queueForm");
const queueList = document.getElementById("queueList");

let queueNumber = 1;

queueForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const doctor = document.getElementById("doctor").value;
  const date = document.getElementById("date").value;
  const timeSlot = document.getElementById("timeSlot").value;

  if (!fullName || !phone || !doctor || !date || !timeSlot) {
    alert("Iltimos, barcha maydonlarni to'ldiring!");
    return;
  }

  const emptyText = queueList.querySelector(".empty-text");
  if (emptyText) {
    emptyText.remove();
  }

  const item = document.createElement("div");
  item.className = "queue-item";
  item.innerHTML = `
    <p><strong>Navbat #${queueNumber}</strong> — ${doctor}</p>
    <p>Bemor: ${fullName} (${phone})</p>
    <p>Sana va vaqt: ${date} | ${timeSlot}</p>
  `;

  queueList.prepend(item);
  queueNumber++;
  queueForm.reset();
});