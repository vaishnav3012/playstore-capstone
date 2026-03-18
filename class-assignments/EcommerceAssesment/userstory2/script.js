const productList = document.getElementById("productList");
const loading = document.getElementById("loading");
const filter = document.getElementById("filter");

let allProducts = [];

// Fetch Products
async function fetchProducts() {
    try {
        loading.style.display = "block";

        const response = await fetch("./products.json");


        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        const data = await response.json();
        allProducts = data;

        displayProducts(allProducts);
        loading.style.display = "none";

    } catch (error) {
        loading.innerHTML = "Error loading products!";
        console.error(error);
    }
}

// Display Products
function displayProducts(products) {
    productList.innerHTML = "";

    products.forEach(product => {

        let imageUrl = "";

if (product.title === "Laptop") {
    imageUrl = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600";
}
else if (product.title === "Phone") {
    imageUrl = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600";
}
else if (product.title === "Shirt") {
    imageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600";
}
else if (product.title === "Shoes") {
    imageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600";
}


        

        const card = `
            <div class="col-md-4">
                <div class="card product-card h-100">
                    <img src="${imageUrl}" class="card-img-top" alt="${product.title}">
                    <div class="card-body">
                        <h5 class="card-title fw-bold">${product.title}</h5>
                        <p class="text-muted">Category: ${product.category}</p>
                        <p class="price">$${product.price}</p>
                        <button class="btn btn-primary w-100 mt-2">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;

        productList.innerHTML += card;
    });
}


// Filter Logic
filter.addEventListener("change", () => {
    if (filter.value === "all") {
        displayProducts(allProducts);
    } else {
        const filtered = allProducts.filter(
            product => product.category === filter.value
        );
        displayProducts(filtered);
    }
});

// Call function
fetchProducts();
