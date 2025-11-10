// ✅ رابط الـ Google Apps Script Web App الخاص بك
const API_URL = "https://script.google.com/macros/s/AKfycbwuW1JgwfKXBXaB54fVzulXgmJYsvvLZaxXpO-dKzGZ3jza2Wq7NWm98_BMaEg4Prfn/exec";

const buttons = document.querySelectorAll('.product button');
const modal = document.getElementById('purchaseModal');
const closeModal = document.getElementById('closeModal');
const form = document.getElementById('purchaseForm');

// فتح المودال عند الضغط على "Buy Now"
buttons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const product = e.target.parentElement.querySelector('h3').innerText;
    const price = e.target.parentElement.querySelector('.price').innerText;

    document.getElementById('productName').value = product;
    document.getElementById('productPrice').value = price;

    modal.style.display = 'flex';
  });
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

// إرسال البيانات إلى Google Sheet
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    product: document.getElementById('productName').value,
    price: document.getElementById('productPrice').value,
    name: document.getElementById('buyerName').value,
    email: document.getElementById('buyerEmail').value,
    address: document.getElementById('buyerAddress').value
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (result.status === 'success') {
      alert("✅ Order submitted successfully!");
      modal.style.display = 'none';
      form.reset();
    } else {
      alert("⚠️ Error submitting order. Please try again.");
    }
  } catch (error) {
    console.error('Error:', error);
    alert("❌ Connection failed. Please check your internet connection.");
  }
});

// ✨ Scroll animations
const scrollElements = document.querySelectorAll(".scroll-animate");

const elementInView = (el, offset = 100) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight - offset);
};

const displayScrollElement = (el) => el.classList.add("visible");
const hideScrollElement = (el) => el.classList.remove("visible");

window.addEventListener("scroll", () => {
  scrollElements.forEach((el) => {
    if (elementInView(el)) {
      displayScrollElement(el);
    } else {
      hideScrollElement(el);
    }
  });
});
