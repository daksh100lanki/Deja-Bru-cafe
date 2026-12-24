// Profile is saved only in this browser
const form = document.getElementById('profileForm');
const hello = document.getElementById('hello');
function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; }
}
function showProfile() {
    const p = read('dejaBruProfile');
    hello.textContent = p.name ? 'Hello, ' + p.name : 'Create your profile';
    ['name', 'phone', 'drink'].forEach(f => form.elements[f].value = p[f] || '');
}
function showCart() {
    const cart = read('dejaBruCart');
    const list = document.getElementById('myCart');
    let total = 0;
    list.innerHTML = '';
    for (const item in cart) {
        const li = document.createElement('li');
        li.textContent = item + ' x ' + cart[item].qty;
        total += cart[item].price * cart[item].qty;
        list.appendChild(li);
    }
    if (!total) list.innerHTML = '<li>Your cart is empty.</li>';
    document.getElementById('myTotal').textContent = total;
}
form.onsubmit = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    try {
        localStorage.setItem('dejaBruProfile', JSON.stringify(data));
        showProfile();
        document.getElementById('saved').textContent = 'Profile saved.';
    } catch (err) {
        document.getElementById('saved').textContent = 'This browser could not save your profile.';
    }
};
document.getElementById('forget').onclick = () => {
    try { localStorage.removeItem('dejaBruProfile'); } catch (e) {}
    showProfile();
    document.getElementById('saved').textContent = 'Profile removed.';
};
showProfile();
showCart();
