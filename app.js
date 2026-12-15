const API_URL_2 = 'https://script.google.com/macros/s/AKfycbyUnA5tgjts8UAiF4ZYahtoQuOJ2JwyiwMyga8GYHr488FCIqqMS5q2aASSUMsf-gf02A/exec';


const drinks = [
  // Coconut Series
  { id: 1, name: 'Original Coco', price: 5, category: 'coconut' },
  { id: 2, name: 'Passion Coco', price: 6, category: 'coconut' },
  { id: 3, name: 'Melon Coco', price: 6, category: 'coconut' },
  { id: 4, name: 'Kiwi Coco', price: 6, category: 'coconut' },
  { id: 5, name: 'Berry Coco', price: 6, category: 'coconut' },
  { id: 6, name: 'Mango Coco', price: 6, category: 'coconut' },
  { id: 7, name: 'Pine Coco', price: 6, category: 'coconut' },
  { id: 8, name: 'Strawberry Coco', price: 6, category: 'coconut' },
  { id: 9, name: 'Lychee Coco', price: 6, category: 'coconut' },
  { id: 10, name: 'Grape Coco', price: 6, category: 'coconut' },

  // Sugarcane Series
  { id: 11, name: 'Original Cane', price: 5, category: 'Sugarcane' },
  { id: 12, name: 'Kiwi Cane', price: 6, category: 'Sugarcane' },
  { id: 13, name: 'Pine Cane', price: 6, category: 'Sugarcane' },
  { id: 14, name: 'Melon Cane', price: 6, category: 'Sugarcane' },
  { id: 15, name: 'Lychee Cane', price: 6, category: 'Sugarcane' },
  { id: 16, name: 'Mango Cane', price: 6, category: 'Sugarcane' },
  { id: 17, name: 'Berry Cane', price: 6, category: 'Sugarcane' },
  { id: 18, name: 'Strawberry Cane', price: 6, category: 'Sugarcane' },
  { id: 19, name: 'Passion Cane', price: 6, category: 'Sugarcane' },
  { id: 20, name: 'Grape Cane', price: 6, category: 'Sugarcane' },

  // Signature Drinks (ids were 9 and 10, which clashed with Coconut)
  { id: 27, name: 'Jiwang Coco', price: 8, category: 'Signature', img: 'jiwang.jpeg' },
  { id: 28, name: 'Jiwang Cane', price: 8, category: 'Signature' },

  // Coconut Lassi (Original is RM8 on the board)
  { id: 21, name: 'Mango Lassi', price: 9, category: 'Lassi', img: 'mangolassi.jpeg' },
  { id: 22, name: 'Strawberry Lassi', price: 9, category: 'Lassi', img: 'strawberrylassi.jpeg' },
  { id: 23, name: 'Original Lassi', price: 8, category: 'Lassi', img: 'originallassi.jpeg' },

  // Coconut Shakes
  { id: 24, name: 'Original Shake', price: 10, category: 'Shake' },
  { id: 25, name: 'Blueberry Shake', price: 11, category: 'Shake' , img: 'blueberryshake.jpeg'},
  { id: 29, name: 'Strawberry Shake', price: 11, category: 'Shake' },
  { id: 30, name: 'Mango Shake', price: 11, category: 'Shake', img: 'mangoshake.jpeg' },
  { id: 26, name: 'Chocolate Coco Shake', price: 12, category: 'Shake'},

  // Special Drinks
  { id: 31, name: 'Matcha Coco', price: 10, category: 'Special',img: 'matchacoco.jpeg' },
  { id: 32, name: 'Coco Cloud Coffee', price: 10, category: 'Special', img: 'cococloudcoffee.jpeg' },
  { id: 33, name: 'Coco Cloud Ube', price: 11, category: 'Special' },
  { id: 34, name: 'Coco Cloud Chocolate', price: 12, category: 'Special' , img: 'cococloudchocolate.jpeg' },
  { id: 35, name: 'Cupid Kiss', price: 11, category: 'Special', img: 'cupidkiss.jpeg' },
  { id: 36, name: 'Coconut Ice Cream', price: 3, category: 'Special' },

  { id: 37, name: 'Chocolate Affogato', price: 5, category: 'Affogato'},
  { id: 38, name: 'Dalgona Affogato', price: 5, category: 'Affogato'},
  {id: 39, name: 'Ube Affogato', price: 5, category: 'Affogato'}

];

let basket = [];

// ---------- MENU BUTTONS ----------
drinks.forEach(d => {
  const btn = document.createElement('button');
  btn.className = `drink-btn btn-${d.category}`;
  const imgFile = d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpeg';
  btn.innerHTML = `
    <img class="d-img" src="images/${imgFile}" alt="${d.name}" loading="lazy" onerror="this.style.display='none'">
    <span class="d-name">${d.name}</span>
    <span class="d-price">RM${d.price.toFixed(2)}</span>
  `;
  btn.onclick = () => {
    addToBasket(d);
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 180);
  };
  const container = document.getElementById(`${d.category}-series`);
  if (container) container.appendChild(btn);
});

// ---------- CATEGORY TABS ----------
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ---------- QUANTITY STEPPER ----------
const qtyEl = document.getElementById('qty');
document.getElementById('qtyMinus').onclick = () => { qtyEl.value = Math.max(1, (parseInt(qtyEl.value) || 1) - 1); };
document.getElementById('qtyPlus').onclick = () => { qtyEl.value = (parseInt(qtyEl.value) || 1) + 1; };

// ---------- PAYMENT TOGGLE ----------
document.querySelectorAll('#payToggle button').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('#payToggle button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('paymentMethod').value = b.dataset.pay;
  });
});

// ---------- BASKET ----------
function addToBasket(drink) {
  const qty = Math.max(1, parseInt(qtyEl.value) || 1);
  basket.push({ id: drink.id, name: drink.name, price: drink.price, quantity: qty, total: drink.price * qty });
  renderBasket();
  qtyEl.value = 1; // reset after each add
}

function renderBasket() {
  const list = document.getElementById('basketList');
  list.innerHTML = '';
  let grandTotal = 0;

  if (basket.length === 0) {
    list.innerHTML = '<li class="empty">Tap a drink to start an order</li>';
  } else {
    basket.forEach((item, index) => {
      grandTotal += item.total;
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.quantity}× ${item.name}</span>
        <span class="price">RM${item.total.toFixed(2)}</span>
        <button class="remove-btn" onclick="removeFromBasket(${index})" aria-label="Remove">✕</button>`;
      list.appendChild(li);
    });
    list.scrollTop = list.scrollHeight;
  }
  document.getElementById('basketTotal').innerText = `RM${grandTotal.toFixed(2)}`;
  document.getElementById('submitBtn').disabled = basket.length === 0;
}

function removeFromBasket(index) {
  basket.splice(index, 1);
  renderBasket();
}

async function submitOrder() {
  if (basket.length === 0) return;
  const summary = document.getElementById('summary');
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  summary.innerText = '⏳ Sending order...';

  try {
    await fetch(API_URL_2, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({
        items: basket,
        payment: document.getElementById('paymentMethod').value
      })
    });
    basket = [];
    renderBasket();
    summary.innerText = '✅ Order saved!';
  } catch (e) {
    summary.innerText = '❌ Could not send. Try again.';
    btn.disabled = false;
  }
  await loadMonthlySalesChart();
}

// ---------- DAILY REPORT ----------
async function fetchReport() {
  const summary = document.getElementById('summary');
  const reportDate = document.getElementById('reportDate').value;
  if (!reportDate) { summary.innerText = 'Please select a date.'; return; }
  summary.innerText = '⏳ Loading report...';

  try {
    const response = await fetch(API_URL_2);
    if (!response.ok) throw new Error('Unable to retrieve sales data.');
    const allSales = await response.json();

    let dailyTotal = 0;
    const itemCounts = {};
    allSales.forEach(row => {
      if (row[0] === reportDate) {
        dailyTotal += Number(row[5]) || 0;
        itemCounts[row[2]] = (itemCounts[row[2]] || 0) + (Number(row[4]) || 0);
      }
    });

    const topProduct = Object.keys(itemCounts).reduce(
      (a, b) => itemCounts[a] > itemCounts[b] ? a : b, 'None');

    document.getElementById('dayTotal').innerText = `RM${dailyTotal.toFixed(2)}`;
    document.getElementById('bestSeller').innerText = topProduct;
    summary.innerText = '✅ Report updated.';
  } catch (error) {
    console.error('Report error:', error);
    summary.innerText = '❌ Failed to load data. Check Apps Script.';
  }
}

// ---------- MONTHLY CHART ----------
let monthlyChart = null;

async function loadMonthlySalesChart() {
  try {
    const response = await fetch(API_URL_2);
    if (!response.ok) throw new Error('Could not load sales data');
    const allSales = await response.json();
    if (!Array.isArray(allSales)) throw new Error('Invalid sales data returned by Apps Script');

    const monthlySales = {};
    allSales.forEach(row => {
      const month = String(row[0]).substring(0, 7);
      if (/^\d{4}-\d{2}$/.test(month)) {
        monthlySales[month] = (monthlySales[month] || 0) + (Number(row[5]) || 0);
      }
    });

    const months = Object.keys(monthlySales).sort();
    const labels = months.map(m => {
      const [y, mm] = m.split('-');
      return new Date(Number(y), Number(mm) - 1).toLocaleDateString('en-MY', { month: 'short', year: 'numeric' });
    });
    const values = months.map(m => monthlySales[m]);

    const canvas = document.getElementById('monthlySalesChart');
    if (!canvas) throw new Error('Monthly sales chart canvas not found');
    if (monthlyChart) monthlyChart.destroy();

    monthlyChart = new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Monthly Revenue (RM)',
          data: values,
          backgroundColor: '#24c79a',
          borderColor: '#0f8f6d',
          borderWidth: 1,
          borderRadius: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: { display: true, text: 'Monthly Sales Revenue (RM)', color: '#0b3b4a', font: { size: 16, weight: '700' } },
          tooltip: { callbacks: { label: c => 'Revenue: RM ' + c.parsed.y.toFixed(2) } }
        },
        scales: {
          y: { beginAtZero: true, ticks: { callback: v => 'RM ' + v } }
        }
      }
    });
  } catch (error) {
    console.error('Monthly chart error:', error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderBasket();
  loadMonthlySalesChart();
});