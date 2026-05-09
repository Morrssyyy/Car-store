const carData = [
    { id: 1, name: "Sport Sedan", price: 85000, img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500", desc: "Equipped with a V8 engine and carbon fiber body for maximum speed." },
    { id: 2, name: "Luxury SUV", price: 92000, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500", desc: "All-terrain capability with a premium leather interior and panoramic roof." },
    { id: 3, name: "Electric Coupe", price: 110000, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500", desc: "Zero emissions with dual-motor AWD and 0-60 in under 3 seconds." }
];

let cart = [];

function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', isDark ? 'light' : 'dark');
    document.querySelector('.theme-toggle').innerText = isDark ? 'Dark Mode' : 'Light Mode';
}

function switchAuth(target) {
    document.getElementById('login-box').classList.toggle('hidden', target === 'register');
    document.getElementById('register-box').classList.toggle('hidden', target === 'login');
}

function handleLogin(e) {
    e.preventDefault();
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('home-section').classList.remove('hidden');
    document.getElementById('logout-link').classList.remove('hidden');
    document.getElementById('cart-nav').classList.remove('hidden');
    renderCars();
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const errorBox = document.getElementById('validation-error');

    if (name.trim() === "") {
        errorBox.innerText = "Please enter your full name.";
        errorBox.style.display = "block";
    } else {
        errorBox.style.display = "none";
        alert("Account Registered! Please Sign In.");
        switchAuth('login');
    }
}

function renderCars() {
    const grid = document.getElementById('car-display');
    grid.innerHTML = carData.map(car => `
        <div class="car-card" onclick="openDetails(${car.id})">
            <img src="${car.img}" alt="${car.name}">
            <div class="card-info">
                <h3>${car.name}</h3>
                <p class="price-tag">$${car.price.toLocaleString()}</p>
                <button class="nav-btn" style="width:100%">View Details</button>
            </div>
        </div>
    `).join('');
}

function openDetails(id) {
    const car = carData.find(c => c.id === id);
    const modal = document.getElementById('details-modal');
    document.getElementById('modal-body').innerHTML = `
        <img src="${car.img}" style="width:100%; border-radius:8px; margin-bottom:20px">
        <h2 style="color:var(--primary)">${car.name}</h2>
        <p style="line-height:1.6; margin-bottom:20px">${car.desc}</p>
        <div style="display:flex; justify-content:space-between; align-items:center">
            <span style="font-size:24px; font-weight:bold">$${car.price.toLocaleString()}</span>
            <button class="action-btn" style="width:auto; padding:12px 30px" onclick="addToCart(${car.id})">Add to Cart</button>
        </div>
    `;
    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('details-modal').classList.add('hidden');
}

function addToCart(id) {
    const car = carData.find(c => c.id === id);
    cart.push(car);
    updateCart();
    alert("Added to cart!");
    closeModal();
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsDiv = document.getElementById('cart-items');
    itemsDiv.innerHTML = cart.map((item, index) => `
        <div style="padding:15px; border-bottom:1px solid rgba(128,128,128,0.2); display:flex; justify-content:space-between">
            <div>
                <strong>${item.name}</strong><br>
                <small>$${item.price.toLocaleString()}</small>
            </div>
            <button onclick="removeFromCart(${index})" style="color:red; background:none; border:none; cursor:pointer">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cart-total').innerText = "$" + total.toLocaleString();
}

function removeFromCart(i) {
    cart.splice(i, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('hidden');
}

function logout() { location.reload(); }
function checkout() { alert("Order Confirmed!"); cart = []; updateCart(); toggleCart(); }