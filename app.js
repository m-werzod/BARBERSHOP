// app.js

const services = [
  {
    name: { en: "Fade Cut", ru: "Стрижка Фейд", uz: "Fade soch turmagi" },
    price: "$20",
    image: "assets/images/fade.jpg"
  },
  {
    name: { en: "Beard Trim", ru: "Подравнивание бороды", uz: "Soqolni tekislash" },
    price: "$15",
    image: "assets/images/beard.jpg"
  },
  {
    name: { en: "Hair Tattoo", ru: "Волосы тату", uz: "Soch tatuirovkasi" },
    price: "$35",
    image: "assets/images/tattoo.jpg"
  }
];

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  renderServices();
}

function renderServices() {
  const container = document.getElementById('services-list');
  container.innerHTML = '';
  services.forEach(service => {
    const div = document.createElement('div');
    div.className = "bg-white text-black rounded-lg overflow-hidden shadow-md";
    div.innerHTML = `
      <img src="${service.image}" alt="${service.name[currentLang]}" class="w-full h-40 object-cover">
      <div class="p-4">
        <h4 class="text-xl font-bold">${service.name[currentLang]}</h4>
        <p class="text-orange-600 font-semibold">${service.price}</p>
      </div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = e.target.name.value;
  const time = e.target.time.value;

  const message = `New booking from ${name} at ${time}`;
  
  // Example: Trigger Telegram bot or SMS API (you'd need backend support)
  alert("Booking confirmed! We'll notify the barber.");
  
  // You can integrate with:
  // SMS API like Twilio / Nexmo
  // Telegram Bot API using fetch and backend
});

window.onload = () => renderServices();
