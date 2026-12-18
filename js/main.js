
// ==================================
// CITRA & CO. - SHOPPING BAG
// ==================================

let bag = JSON.parse(localStorage.getItem("citraBag")) || [];

// Create shopping bag drawer
document.body.insertAdjacentHTML("beforeend", `
    <div id="bagBackdrop" class="hidden fixed inset-0 bg-black/50 z-40"></div>

    <div id="bagDrawer"
        class="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 p-6 translate-x-full transition-transform duration-300 overflow-y-auto">

        <div class="flex justify-between items-center border-b pb-5">
            <h2 class="font-serif text-2xl">Your Bag</h2>
            <button id="closeBag" class="text-3xl">&times;</button>
        </div>

        <div id="bagItems" class="py-6"></div>

        <div class="border-t pt-5">
            <p id="shippingMessage" class="text-sm mb-3"></p>
            <div class="h-2 bg-gray-200 rounded">
                <div id="shippingProgress" class="h-2 bg-orange-400 rounded"></div>
            </div>

            <div class="flex justify-between mt-5 text-lg">
                <span>Subtotal</span>
                <span id="bagSubtotal">$0.00</span>
            </div>

            <button id="checkoutButton"
                class="bg-orange-500 text-white p-4 w-full mt-5">
                CHECKOUT
            </button>
        </div>
    </div>
`);

const drawer = document.getElementById("bagDrawer");
const backdrop = document.getElementById("bagBackdrop");

function saveBag() {
    localStorage.setItem("citraBag", JSON.stringify(bag));
}

function updateBagCount() {
    const count = bag.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("#bagCount").forEach(element => {
        element.textContent = count;
    });
}

function openBag() {
    drawer.classList.remove("translate-x-full");
    backdrop.classList.remove("hidden");
    renderBag();
}

function closeBag() {
    drawer.classList.add("translate-x-full");
    backdrop.classList.add("hidden");
}

function addToBag(name, price) {
    const existing = bag.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        bag.push({name, price, quantity: 1});
    }

    saveBag();
    updateBagCount();
    renderBag();
    openBag();
}

function renderBag() {
    const container = document.getElementById("bagItems");

    if (bag.length === 0) {
        container.innerHTML = `
            <p class="text-center text-gray-500 py-10">
                Your bag is empty.
            </p>`;
    } else {
        container.innerHTML = bag.map((item, index) => `
            <div class="border-b py-4">
                <div class="flex justify-between">
                    <div>
                        <h3 class="font-serif">${item.name}</h3>
                        <p class="text-orange-500">$${item.price}</p>
                    </div>
                    <button data-remove="${index}" class="text-red-500">
                        Remove
                    </button>
                </div>

                <div class="flex gap-4 items-center mt-3">
                    <button data-minus="${index}" class="border px-3">−</button>
                    <span>${item.quantity}</span>
                    <button data-plus="${index}" class="border px-3">+</button>
                </div>
            </div>
        `).join("");
    }

    const subtotal = bag.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    document.getElementById("bagSubtotal").textContent =
        "$" + subtotal.toFixed(2);

    const remaining = Math.max(0, 80 - subtotal);

    document.getElementById("shippingMessage").textContent =
        remaining > 0
        ? `Add $${remaining.toFixed(2)} more for free shipping!`
        : "Congratulations! You qualify for free shipping.";

    document.getElementById("shippingProgress").style.width =
        Math.min(100, subtotal / 80 * 100) + "%";
}

// Bag quantity and remove buttons
document.getElementById("bagItems").addEventListener("click", event => {
    const index = Number(
        event.target.dataset.plus ??
        event.target.dataset.minus ??
        event.target.dataset.remove
    );

    if (!Number.isInteger(index) || !bag[index]) return;

    if (event.target.hasAttribute("data-plus")) {
        bag[index].quantity++;
    }

    if (event.target.hasAttribute("data-minus")) {
        bag[index].quantity--;

        if (bag[index].quantity <= 0) {
            bag.splice(index, 1);
        }
    }

    if (event.target.hasAttribute("data-remove")) {
        bag.splice(index, 1);
    }

    saveBag();
    updateBagCount();
    renderBag();
});

// Open and close bag
document.getElementById("bagButton").addEventListener("click", openBag);
document.getElementById("closeBag").addEventListener("click", closeBag);
backdrop.addEventListener("click", closeBag);

// Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeBag();
    }
});

// Checkout
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (bag.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    const orderNumber = Math.floor(10000 + Math.random() * 90000);

    alert("Thank you! Your order number is #" + orderNumber);

    bag = [];
    saveBag();
    updateBagCount();
    renderBag();
    closeBag();
});

// Initial setup
updateBagCount();
renderBag();
