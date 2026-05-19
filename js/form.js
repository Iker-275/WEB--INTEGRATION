// form.js

const productForm = document.getElementById("productForm");

const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const companyInput = document.getElementById("company");
const featuredInput = document.getElementById("featured");

const submitBtn = document.getElementById("submitBtn");
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
async function loadProductForEdit() {

    if (!productId) {
        return;
    }

    try {

        const response = await fetch(
            `https://demo-product-ary0.onrender.com/api/products/${productId}`
        );

        const data = await response.json();

        const product = data.product;

        // Fill form inputs
        nameInput.value = product.name;
        priceInput.value = product.price;
        companyInput.value = product.company;
        featuredInput.checked = product.featured;

        // Change button text
        submitBtn.textContent = "Update Product";

    } catch (error) {

        console.error("Error loading product:", error);
    }
}


productForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    // Create product object
    const product = {
        name: nameInput.value,
        price: parseFloat(priceInput.value),
        company: companyInput.value,
        featured: featuredInput.checked
    };
    console.log(product);
    try {
        // UPDATE
        if (productId) {
            await updateProduct(productId, product);
            alert("Product updated successfully");
        }
        // CREATE
        else {
            await createProduct(product);
            alert("Product created successfully");
        }
        // Redirect to products page
        window.location.href = "products.html";
    } catch (error) {
        console.error(error);
        alert("Something went wrong");
    }
});
loadProductForEdit();