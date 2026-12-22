
// ==================================
// ALPHA SHOP - PRODUCT DATA
// ==================================

const products = [
    {
        id: 1,
        name: "Dell Laptop",
        category: "Laptop",
        price: 55000,
        image: "images/lap1.avif"
    },
    {
        id: 2,
        name: "HP Laptop",
        category: "Laptop",
        price: 48000,
        image: "images/lap2.avif"
    },
    {
        id: 3,
        name: "Lenovo Laptop",
        category: "Laptop",
        price: 42000,
        image: "images/lap3.avif"
    },
    {
        id: 4,
        name: "Samsung TV",
        category: "TV",
        price: 45000,
        image: "images/tv1.avif"
    },
    {
        id: 5,
        name: "LG Smart TV",
        category: "TV",
        price: 32000,
        image: "images/tv2.avif"
    },
    {
        id: 6,
        name: "Sony TV",
        category: "TV",
        price: 55000,
        image: "images/tv3.avif"
    },
    {
        id: 7,
        name: "iPhone 15",
        category: "Mobile",
        price: 79000,
        image: "images/mobile1.avif"
    },
    {
        id: 8,
        name: "Samsung Mobile",
        category: "Mobile",
        price: 25000,
        image: "images/mobile2.avif"
    },
    {
        id: 9,
        name: "Samsung Watch",
        category: "Watch",
        price: 18000,
        image: "images/watch1.avif"
    },
    {
        id: 10,
        name: "Apple Watch",
        category: "Watch",
        price: 35000,
        image: "images/watch2.avif"
    }
];


// ==================================
// HTML ELEMENTS
// ==================================

const productContainer =
    document.getElementById("productContainer");

const heading =
    document.getElementById("heading");

const searchInput =
    document.getElementById("searchInput");


// ==================================
// DISPLAY PRODUCTS
// ==================================

function displayProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {

        productContainer.innerHTML = `
            <h3>No products found!</h3>
        `;

        return;
    }

    productList.forEach(product => {

        productContainer.innerHTML += `

            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.onerror=null; this.src='https://placehold.co/300x190?text=Image+Not+Found';"
                >

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <div class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>

                <button onclick="orderProduct(${product.id})">
                    Order
                </button>

            </div>

        `;

    });

}


// ==================================
// CATEGORY FILTER
// ==================================

let selectedCategory = "All";

function filterProducts(category) {

    selectedCategory = category;

    searchInput.value = "";

    heading.innerText =
        category === "All"
            ? "All Products"
            : category + " Products";

    const filteredProducts =
        category === "All"
            ? products
            : products.filter(product =>
                product.category === category
            );

    displayProducts(filteredProducts);

}


// ==================================
// SEARCH PRODUCTS
// ==================================

function searchProducts() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchesName =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            product.category.toLowerCase().includes(searchValue);

        const matchesSelectedCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return (
            (matchesName || matchesCategory) &&
            matchesSelectedCategory
        );

    });

    heading.innerText = "Search Results";

    displayProducts(filteredProducts);

}


// ==================================
// ORDER PRODUCT
// ==================================

let selectedProduct = null;

function orderProduct(productId) {

    selectedProduct =
        products.find(product => product.id === productId);

    if (!selectedProduct) return;

    document.getElementById("searchSection").style.display = "none";

    document.getElementById("welcome").style.display = "none";

    document.getElementById("productsSection").style.display = "none";

    document.getElementById("orderPage").style.display = "block";

    document.getElementById("confirmationPage").style.display = "none";

    document.getElementById("footer").style.display = "none";

    document.getElementById("orderDetails").innerHTML = `

        <div class="product-card">

            <img
                src="${selectedProduct.image}"
                alt="${selectedProduct.name}"
            >

            <h2>${selectedProduct.name}</h2>

            <p>Category: ${selectedProduct.category}</p>

            <div class="price">
                ₹${selectedProduct.price.toLocaleString("en-IN")}
            </div>

        </div>

    `;

    window.scrollTo(0, 0);

}


// ==================================
// CONFIRM ORDER
// ==================================

function confirmOrder() {

    if (!selectedProduct) return;

    document.getElementById("orderPage").style.display = "none";

    document.getElementById("confirmationPage").style.display = "block";

    document.getElementById("footer").style.display = "block";

    window.scrollTo(0, 0);

}


// ==================================
// BACK TO HOME
// ==================================

function goHome() {

    selectedProduct = null;

    selectedCategory = "All";

    searchInput.value = "";

    document.getElementById("searchSection").style.display = "block";

    document.getElementById("welcome").style.display = "block";

    document.getElementById("productsSection").style.display = "block";

    document.getElementById("orderPage").style.display = "none";

    document.getElementById("confirmationPage").style.display = "none";

    document.getElementById("footer").style.display = "block";

    heading.innerText = "All Products";

    displayProducts(products);

    window.scrollTo(0, 0);

}


// ==================================
// INITIAL LOAD
// ==================================

displayProducts(products);
