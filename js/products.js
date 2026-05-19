
const tableBody = document.getElementById("productTableBody");

async function loadProducts() {
    const products = await getProducts();
    console.log(products);
    tableBody.innerHTML = "";
    if (!products || products.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='7'>No products found</td></tr>";
        return;
    }
    
    products.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${product._id}</td>
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${product.company}</td>
            <td>${product.featured}</td>
            <td>${new Date(product.createdAt).toLocaleDateString()}</td>
            <td>
                <button onclick="editProduct('${product._id}')">
                    Edit
                </button>

                <button onclick="removeProduct('${product._id}')">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}


async function removeProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
        return;
    }

    await deleteProduct(id);

    alert("Product deleted successfully");

    loadProducts();
}


function editProduct(id) {

    // Redirect to form page
    // passing product id in URL

    window.location.href = `index.html?id=${id}`;
}


loadProducts();