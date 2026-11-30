
// PINALES - PRODUCT CATALOG


const products = [
    {
        id: 1,
        name: "Essential Black Oversized T-Shirt",
        category: "Essential",
        price: 29.99,
        image: "images/essential-black-tee.jpg"
    },
    {
        id: 2,
        name: "Graphic White Oversized T-Shirt",
        category: "Urban",
        price: 34.99,
        image: "images/graphic-white-tee.jpg"
    },
    // {
    //     id: 3,
    //     name: "Essential White T-Shirt",
    //     category: "Essential",
    //     price: 27.99,
    //     image: "images/essential-white-detail.jpg"
    // },
    {
        id: 4,
        name: "Graphic Long Sleeve T-Shirt",
        category: "Urban",
        price: 36.99,
        image: "images/graphic-long-sleeve.jpg"
    }
];


// CART

let cart = [];

// DISPLAY PRODUCTS

function displayProducts() {
    const productsContainer = document.getElementById("products");

    productsContainer.innerHTML = "";

    products.forEach(function(product) {
        const productCard = document.createElement("article");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <span>${product.price.toFixed(2)} €</span>

                <button onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>
            </div>
        `;

        productsContainer.appendChild(productCard);
    });
}

// ADD PRODUCT TO CART

function addToCart(productId) {
    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    cart.push(selectedProduct);

    updateCart();
}

// UPDATE CART

function updateCart() {
    const cartCount = document.getElementById("cart-count");

    cartCount.textContent = cart.length;

    console.log("Current cart:", cart);
}

// INITIALIZE WEBSITE

displayProducts();
