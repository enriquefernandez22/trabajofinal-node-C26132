console.log("Iniciando el proyecto final...");

const url_API = 'https://fakestoreapi.com/';

const args = process.argv.slice(2);
console.log("Argumentos recibidos:", args);

const argumentos_validos = ["GET", "POST", "PUT", "DELETE"];


async function programaPrincipal() {
    const metodo = args[0].toUpperCase();
    if (!argumentos_validos.includes(metodo)) {
        console.error(`Método HTTP no válido: ${metodo}. Por favor, ingrese uno de los siguientes métodos: ${argumentos_validos.join(", ")}.`);
        process.exit(1);
    }

    switch (metodo) {
        case "GET":
            if (args[1] == "/products") {
                try{
                    const response = await fetch(`${url_API}products`, {
                        method: "GET"
                    })
                        if (!response.ok) {
                            throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
                        }
                    const data = await response.json();
                    console.log("Datos obtenidos:", data);


                }catch (error) {
                    console.error("Error al realizar GET:", error);
                }   
            } else if (args[1].startsWith("/products/")) {
                let id = args[1].split("/")[2];
                try{
                    const response = await fetch(`${url_API}products/${id}`, {
                        method: "GET"
                    })
                    if (!response.ok) {
                        throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
                    }
                    const data = await response.json();
                    console.log("Datos obtenidos:", data);

                }catch (error) {
                    console.error("Error al realizar GET:", error);
                }

            } else {
                console.error(`Ruta no válida para GET: ${args[1]}. Por favor, ingrese una ruta válida como "/products" o "/products/{id}".`);
                break;
            }
        case "POST":
            if (args[1] == "products") {
                const title = args[2];
                const price = args[3];
                const category = args[4];

                if (!title || !price || !category) {
                    console.error("Error: Debes proporcionar title, price y category. Formato: npm run start POST products <title> <price> <category>");
                    process.exit(1);
                }

                try {
                    const nuevoProducto = {
                        title: title,
                        price: parseFloat(price),
                        category: category
                    };

                    const response = await fetch(`${url_API}products`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(nuevoProducto)
                    });

                    if (!response.ok) {
                        throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
                    }

                    const data = await response.json();
                    console.log("Producto creado exitosamente:", data);

                } catch (error) {
                    console.error("Error al realizar POST:", error);
                }
            } else {
                console.error(`Ruta no válida para POST: ${args[1]}. Por favor, ingrese "products".`);
                break;
            }
            break;
        case "DELETE":
            if (args[1].startsWith("products/")) {
                const productId = args[1].split("/")[1];

                if (!productId) {
                    console.error("Error: Debes proporcionar un productId. Formato: npm run start DELETE products/<productId>");
                    process.exit(1);
                }

                try {
                    const response = await fetch(`${url_API}products/${productId}`, {
                        method: "DELETE"
                    });

                        if (!response.ok) {
                        throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
                    }

                    const data = await response.json();
                    console.log("Producto eliminado exitosamente:", data);

                } catch (error) {
                    console.error("Error al realizar DELETE:", error);
                }
            } else {
                console.error(`Ruta no válida para DELETE: ${args[1]}. Por favor, ingrese "products/<productId>".`);
                break;
            }
            break;
    }
}
programaPrincipal();