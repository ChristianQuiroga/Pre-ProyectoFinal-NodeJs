// index.js
// Este código es un ejemplo de cómo usar la API de Fake Store para obtener productos y detalles de productos específicos.
// Puedes ejecutar este código con Node.js y pasar comandos para obtener productos, obtener un producto específico, crear un nuevo producto o eliminar un producto por su ID.
async function fetchFakeStoreProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    console.log(data);
    //return data;
  } catch (error) {
    console.error("Error Products:", error);
    throw error;
  } finally {
    console.log("Fetch completado.");
  }
}

// Función para obtener un producto específico por su ID
async function fetchFakeStoreProductById(productId) {
  try {
    const response = await fetch(
      `https://fakestoreapi.com/products/${productId}`,
    );
    if (!response.ok) {
      throw new Error(`Product with ID ${productId} not found`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error products:", error);
  } finally {
    console.log("Fetch completado.");
  }
}

//Función Post para crear un nuevo producto
async function createFakeStoreProduct(product) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error creating product:", error);
  } finally {
    console.log("Product creation completed.");
  }
}

// Función Delete para eliminar un producto por su ID
async function deleteFakeStoreProductById(productId) {
  try {
    const response = await fetch(
      `https://fakestoreapi.com/products/${productId}`,
      {
        method: "DELETE",
      },
    );
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error deleting product:", error);
  } finally {
    console.log("Product deletion completed.");
  }
}

// Obtener los argumentos de la línea de comandos
const args = process.argv.slice(2);

// Ejecutar la función correspondiente según el comando ingresado
// Ejemplo de uso:
// node index.js GET products
// node index.js GET products/1
// node index.js POST products "New Product" 19.99 "category"
// node index.js DELETE products/1
(async () => {
  switch (args[0]) {
    case "GET":
      if (args[1] === "products") {

        await fetchFakeStoreProducts();
        
      } else if (args[1] && args[1].startsWith("products/")) {
        const productId = args[1].split("/")[1];

        if (productId && !isNaN(productId)) {

          await fetchFakeStoreProductById(productId);

        } else {
          console.log(
            "Invalid product ID. Use 'GET products/<number>' to fetch a specific product.",
          );
        }
      } else {
        console.log(
          'Unknown GET command. Use "GET products" to fetch all products or "GET products/<id>" for a specific product.',
        );
      }
      break;

    case "POST":
      if (args[1] === "products") {
        const [, , title, price, category, description, image] = args; // Desestructuramos los argumentos para obtener los detalles del producto

        const defaultProductData = {
          description: description || "No description provided",
          image: image || "https://via.placeholder.com/150",
        }; // Spread operator para incluir valores por defecto si no se proporcionan

        const newProduct = {
          title,
          price,
          category,
          ...defaultProductData,
        };

        await createFakeStoreProduct(newProduct);
      }
      break;

    case "DELETE":
      if (args[1] && args[1].startsWith("products/")) {
        const productId = args[1].split("/")[1];

        if (productId && !isNaN(productId)) {
          
          await deleteFakeStoreProductById(productId);

        } else {
          console.log(
            "Invalid product ID. Use 'DELETE products/<number>' to delete a specific product.",
          );
        }
      }
      break;
    default:
  }
})();
