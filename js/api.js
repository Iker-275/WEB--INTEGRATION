// these are our services/api/repositories

const BASE_URL = "https://demo-product-ary0.onrender.com/api/products";


async function getProducts() {
    try {
        const response = await fetch(BASE_URL);

        console.log("Fetched response:", response);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const res = await response.json();
        console.log("Fetched products:", res.data);

        return res.data;

    } catch (error) {
        console.error("Error fetching products:", error);
    }
}


async function createProduct(product) {
    try {

        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("Failed to create product");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Error creating product:", error);
    }
}

async function updateProduct(id, product) {

    try {

        const response = await fetch(`${BASE_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("Failed to update product");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Error updating product:", error);
    }
}


async function deleteProduct(id) {

    try {

        const response = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete product");
        }

        return true;

    } catch (error) {
        console.error("Error deleting product:", error);
    }
}