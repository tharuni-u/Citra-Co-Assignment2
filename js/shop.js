
const products = [
    {id:1, name:"Amber Bud Vase", category:"vase", price:48, emoji:"🏺"},
    {id:2, name:"White Ceramic Bowl", category:"tableware", price:35, emoji:"🥣"},
    {id:3, name:"Citrus Candle", category:"candle", price:22, emoji:"🕯️"},
    {id:4, name:"Mini Clay Vase", category:"vase", price:32, emoji:"🏺"},
    {id:5, name:"Orange Trinket Dish", category:"tableware", price:18, emoji:"🍊"},
    {id:6, name:"Stoneware Cup", category:"tableware", price:25, emoji:"☕"},
    {id:7, name:"Botanical Decor", category:"decor", price:40, emoji:"🌿"},
    {id:8, name:"Peach Candle", category:"candle", price:28, emoji:"🕯️"},
    {id:9, name:"Classic White Vase", category:"vase", price:55, emoji:"🏺"},
    {id:10, name:"Orange Bowl", category:"tableware", price:30, emoji:"🥣"},
    {id:11, name:"Leaf Ornament", category:"decor", price:20, emoji:"🍃"},
    {id:12, name:"Ceramic Candle Holder", category:"candle", price:38, emoji:"🕯️"}
];

let wishlist = JSON.parse(localStorage.getItem("citraWishlist")) || [];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

function displayProducts() {

    let filtered = [...products];

    const search = searchInput.value.toLowerCase();

    filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(product =>
            product.category === categoryFilter.value
        );
    }

    if (sortSelect.value === "low") {
        filtered.sort((a,b) => a.price - b.price);
    }

    if (sortSelect.value === "high") {
        filtered.sort((a,b) => b.price - a.price);
    }

    if (sortSelect.value === "name") {
        filtered.sort((a,b) => a.name.localeCompare(b.name));
    }

    grid.innerHTML = "";

    document.getElementById("productCount").textContent =
        filtered.length + " Products";

    document.getElementById("noProducts")
        .classList.toggle("hidden", filtered.length !== 0);

    filtered.forEach(product => {

        const liked = wishlist.includes(product.id);

        grid.innerHTML += `
            <div class="border p-4 product-card">

                <div class="bg-orange-50 h-48 flex items-center justify-center relative">
                    <span class="text-7xl">${product.emoji}</span>

                    <button onclick="toggleWishlist(${product.id})"
                        class="absolute top-3 right-3 text-2xl">
                        ${liked ? "❤️" : "♡"}
                    </button>
                </div>

                <p class="text-xs text-orange-500 mt-4 uppercase">
                    ${product.category}
                </p>

                <h3 class="font-serif text-lg mt-2">
                    ${product.name}
                </h3>

                <p class="mt-2">$${product.price}</p>

                <div class="flex gap-2 mt-4">
                    <button onclick="addToBag('${product.name}', ${product.price})"
                        class="bg-orange-500 text-white px-3 py-3 text-xs flex-1">
                        ADD TO BAG
                    </button>

                    <button onclick="showQuickView(${product.id})"
                        class="border px-3 py-3 text-xs">
                        VIEW
                    </button>
                </div>

            </div>
        `;
    });
}

function toggleWishlist(id) {

    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    localStorage.setItem("citraWishlist", JSON.stringify(wishlist));

    displayProducts();
}

function showQuickView(id) {

    const product = products.find(item => item.id === id);

    document.getElementById("quickContent").innerHTML = `
        <div class="text-7xl text-center">${product.emoji}</div>
        <h2 class="font-serif text-2xl mt-5">${product.name}</h2>
        <p class="text-orange-500 mt-3">$${product.price}</p>
        <p class="text-gray-500 mt-3">
            Beautiful handmade ceramic object for your home.
        </p>
        <button onclick="addToBag('${product.name}', ${product.price})"
            class="bg-orange-500 text-white p-3 w-full mt-5">
            ADD TO BAG
        </button>
    `;

    document.getElementById("quickView").classList.remove("hidden");
}

document.getElementById("closeQuickView").addEventListener("click", () => {
    document.getElementById("quickView").classList.add("hidden");
});

document.getElementById("quickView").addEventListener("click", event => {
    if (event.target.id === "quickView") {
        event.currentTarget.classList.add("hidden");
    }
});

searchInput.addEventListener("input", displayProducts);
categoryFilter.addEventListener("change", displayProducts);
sortSelect.addEventListener("change", displayProducts);

displayProducts();
