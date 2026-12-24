// Deja Bru cart: items are saved in this browser
const KEY = 'dejaBruCart';
let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

const panel = document.getElementById('cart');
const list = document.getElementById('cartItems');

function change(name, price, step) {
    const item = cart[name] || { price: price, qty: 0 };
    item.qty += step;
    if (item.qty > 0) cart[name] = item;
    else delete cart[name];
    show();
}

function makeButton(text, label, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.setAttribute('aria-label', label);
    b.onclick = action;
    return b;
}

// Draw the cart again after every change
function show() {
    list.innerHTML = '';
    let count = 0, total = 0;
    for (const name in cart) {
        const { price, qty } = cart[name];
        count += qty;
        total += price * qty;
        const li = document.createElement('li');
        const text = document.createElement('span');
        text.textContent = name + ' x ' + qty + ' = ₹' + price * qty;
        li.append(text,
            makeButton('−', 'Remove one ' + name, () => change(name, price, -1)),
            makeButton('+', 'Add one ' + name, () => change(name, price, 1)));
        list.appendChild(li);
    }
    if (!count) list.innerHTML = '<li>Your cart is empty. Add something tasty.</li>';
    document.getElementById('count').textContent = count;
    document.getElementById('total').textContent = total;
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
}

// Put an Add button next to every menu item (R = Regular, L = Large)
document.querySelectorAll('.category-card li').forEach(li => {
    const spans = li.querySelectorAll('span');
    const prices = spans[1].textContent.match(/\d+/g).map(Number);
    prices.forEach((price, i) => {
        const size = prices.length > 1 ? (i ? 'Large' : 'Regular') : '';
        const name = spans[0].textContent + (size ? ' (' + size + ')' : '');
        const label = size ? '+' + size[0] : '+ Add';
        const b = makeButton(label, 'Add ' + name + ' to cart', () => {
            change(name, price, 1);
            b.textContent = '✓';
            setTimeout(() => b.textContent = label, 700);
        });
        b.className = 'add';
        li.appendChild(b);
    });
});

document.getElementById('cartOpen').onclick = () => panel.hidden = !panel.hidden;
document.getElementById('cartClose').onclick = () => panel.hidden = true;
document.getElementById('cartClear').onclick = () => { cart = {}; show(); };
show();

// Open the cart when someone picks "My cart" from the side menu
function openFromLink() { if (location.hash === '#cart') panel.hidden = false; }
window.addEventListener('hashchange', openFromLink);
openFromLink();
