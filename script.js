let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    cart.forEach(item => {
        cartItems.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>Rp ${item.price.toLocaleString()}</td>
            </tr>
        `;
    });

    document.getElementById("total-price").innerText =
        "Rp " + total.toLocaleString();
}
function checkout() {
    const payment = document.getElementById("payment-method").value;

    if (cart.length === 0) {
        alert("Keranjang masih kosong 😅");
        return;
    }

    if (payment === "") {
        alert("Silakan pilih metode pembayaran terlebih dahulu 💳");
        return;
    }

    let detailPesanan = "";
    cart.forEach((item, index) => {
        detailPesanan += `${index + 1}. ${item.name} - Rp ${item.price.toLocaleString()}\n`;
    });

    alert(
        "🧾 STRUK PEMBAYARAN\n\n" +
        detailPesanan +
        "\nMetode Pembayaran: " + payment +
        "\nTotal Bayar: Rp " + total.toLocaleString() +
        "\n\nPembayaran Berhasil 🎉\nTerima kasih sudah belanja di DessertGoo 🍰"
    );

    // Reset keranjang
    cart = [];
    total = 0;
    document.getElementById("cart-count").innerText = 0;
    document.getElementById("payment-method").value = "";
    updateCart();
}
