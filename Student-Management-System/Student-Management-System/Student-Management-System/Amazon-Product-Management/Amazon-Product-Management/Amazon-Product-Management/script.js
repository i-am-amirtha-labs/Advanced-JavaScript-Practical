
let products = JSON.parse(
    localStorage.getItem("products")
) || [];

// Display Products
function displayProducts(data = products) {

    let list = document.getElementById("productList");

    list.innerHTML = "";

    data.forEach(product => {

        let index = products.indexOf(product);

        list.innerHTML += `
            <div class="card">

                <img src="${product.image}"
                alt="${product.name}"
                onerror="this.style.display='none'">

                <h3>${product.name}</h3>

                <p class="price">
                    ₹${product.price}
                </p>

                <button class="delete"
                onclick="deleteProduct(${index})">
                Delete
                </button>

            </div>
        `;
    });
}

// Add Product
document.getElementById("productForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    let product = {
        name: document.getElementById("productName").value.trim(),
        price: document.getElementById("price").value,
        image: document.getElementById("image").value.trim()
    };

    products.push(product);

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

    displayProducts();

    this.reset();

});

// Search Product
document.getElementById("search")
.addEventListener("input", function() {

    let value = this.value.toLowerCase();

    let filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);

});

// Delete Product
function deleteProduct(index) {

    products.splice(index, 1);

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

    displayProducts();

}

// Fetch Saved Products
displayProducts();
