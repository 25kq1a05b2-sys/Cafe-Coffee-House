// =================================
// CAFE COFFEE HOUSE
// Complete JavaScript
// =================================

// FOOD MENU

const menuItems = [
    { id: 1, name: "Veg Noodles", price: 80, symbol: "🍜" },
    { id: 2, name: "Egg Rice", price: 80, symbol: "🍳" },
    { id: 3, name: "Chicken Rice", price: 100, symbol: "🍗" },
    { id: 4, name: "Gobi Manchurian", price: 100, symbol: "🥦" },
    { id: 5, name: "Veg Biryani", price: 130, symbol: "🍛" },
    { id: 6, name: "Chicken Biryani", price: 150, symbol: "🍗" },
    { id: 7, name: "Chicken Mandi", price: 250, symbol: "🍖" },
    { id: 8, name: "Cool Drinks", price: 40, symbol: "🥤" },
    { id: 9, name: "Fresh Juice", price: 60, symbol: "🧃" },
    { id: 10, name: "Egg Puff", price: 25, symbol: "🥚" },
    { id: 11, name: "Veg Puff", price: 20, symbol: "🥐" },
    { id: 12, name: "Ice Cream", price: 40, symbol: "🍨" },
    { id: 13, name: "Coffee", price: 30, symbol: "☕" }
];

// CART

let cart = [];

// DISPLAY MENU

function displayMenu() {

    const menu = document.getElementById("menu");

    menu.innerHTML = menuItems.map(item => `
        <div class="food-card">

            <div class="food-symbol">${item.symbol}</div>

            <h3>${item.name}</h3>

            <p>Price: ₹${item.price}</p>

            <button onclick="addToCart(${item.id})">
                Add to Cart
            </button>

        </div>
    `).join("");
}

// ADD TO CART

function addToCart(id) {

    const food = menuItems.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();
}

// DISPLAY CART

function displayCart() {

    const cartDiv = document.getElementById("cart");

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartDiv.innerHTML = cart.map(item => `
            <div class="cart-item">

                <span>
                    ${item.symbol} ${item.name}
                </span>

                <span>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    ₹${item.price * item.quantity}

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </span>

            </div>
        `).join("");
    }

    document.getElementById("total").innerText = getTotal();
}

// CHANGE QUANTITY

function changeQuantity(id, change) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        displayCart();
    }
}

// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();
}

// CALCULATE TOTAL

function getTotal() {

    return cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
}

// QR CODE PAYMENT

function checkout() {

    if (cart.length === 0) {
        alert("Please select food items first!");
        return;
    }

    const amount = getTotal();

    // Change this to your real merchant UPI ID
    const upiId = "yourcafe@upi";

    const cafeName = "Cafe Coffee House";

    const upiLink =
        `upi://pay?pa=${upiId}&pn=${encodeURIComponent(cafeName)}&am=${amount}&cu=INR`;

    const qrURL =
        "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data="
        + encodeURIComponent(upiLink);

    const qrImage = document.getElementById("qrImage");

    qrImage.onerror = function() {
        document.getElementById("paymentStatus").innerText =
            "QR image could not load. Check your internet connection.";
    };

    qrImage.onload = function() {
        document.getElementById("paymentStatus").innerText =
            "QR code generated. Scan using a UPI app.";
    };

    qrImage.src = qrURL;

    document.getElementById("payAmount").innerText = amount;

    document.getElementById("payment").classList.remove("hidden");

    document.getElementById("bill").classList.add("hidden");

    document.getElementById("payment").scrollIntoView({
        behavior: "smooth"
    });
}

// DEMO PAYMENT CONFIRMATION

function confirmDemoPayment() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const confirmed = confirm(
        "This is a college demo. Has the payment been verified?"
    );

    if (!confirmed) return;

    document.getElementById("paymentStatus").innerText =
        "Demo payment marked as confirmed.";

    generateBill();
}

// GENERATE BILL

function generateBill() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName =
        document.getElementById("customerName").value || "Guest";

    const tableNumber =
        document.getElementById("tableNumber").value;

    const orderNumber = Date.now();

    const totalAmount = getTotal();

    const bill = document.getElementById("billContent");

    const rows = cart.map(item => `
        <tr>
            <td>${item.symbol} ${item.name}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price * item.quantity}</td>
        </tr>
    `).join("");

    bill.innerHTML = `

        <h2 style="text-align:center">
            ☕ CAFE COFFEE HOUSE
        </h2>

        <p style="text-align:center">
            CUSTOMER FOOD BILL
        </p>

        <hr>

        <p>Customer: ${customerName}</p>

        <p>Table Number: ${tableNumber}</p>

        <p>Order Number: ${orderNumber}</p>

        <p>Date: ${new Date().toLocaleString()}</p>

        <table width="100%" border="1" cellpadding="8">

            <tr>
                <th>Food Item</th>
                <th>Quantity</th>
                <th>Price</th>
            </tr>

            ${rows}

        </table>

        <h3>Total Amount: ₹${totalAmount}</h3>

        <h3>Payment: DEMO CONFIRMATION</h3>

        <h3 style="text-align:center">
            Thank You! Visit Again ❤️
        </h3>
    `;

    document.getElementById("bill").classList.remove("hidden");

    document.getElementById("payment").classList.add("hidden");

    document.getElementById("bill").scrollIntoView({
        behavior: "smooth"
    });

    cart = [];

    displayCart();
}

// START APPLICATION

displayMenu();

displayCart();