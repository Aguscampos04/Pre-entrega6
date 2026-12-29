
class Producto {
    constructor(id, nombre, precio, stock, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
        this.categoria = categoria;
    }

    mostrarInfo() {
        return `#${this.id} ${this.nombre} - $${this.precio} - Stock: ${this.stock} (${this.categoria})`;    }

    vender(cantidad) {
        if (cantidad > 0 && this.stock >= cantidad) {
            this.stock -= cantidad;
            return true;
        }

        return false;
    }
}

const producto1 = new Producto(1, "Mouse", 15000, 10, "Tecnologia");
const producto2 = new Producto(2, "Teclado", 30000, 5, "Tecnologia");
const producto3 = new Producto(3, "Auriculares", 25000, 8, "Audio");
const producto4 = new Producto(4, "Monitor", 120000, 3, "Tecnologia");
const producto5 = new Producto(5, "Parlante", 45000, 0, "Audio");
const producto6 = new Producto(6, "Webcam", 35000, 4, "Tecnologia");
const producto7 = new Producto(7, "Microfono", 55000, 2, "Audio");

const productos = [producto1, producto2, producto3, producto4, producto5, producto6, producto7];
const carrito = [];

function armarListado(lista) {
    return lista.map(p => p.mostrarInfo()).join("\n");
}

function mostrarResultado(titulo, lista) {
    if (lista.length === 0) {
        console.log(`${titulo}: no se encontraron productos`);
        alert(`${titulo}\n\nNo se encontraron productos.`);
        return;
    }
    console.log(titulo, lista);
    alert(`${titulo}\n\n${armarListado(lista)}`);
}

function mostrarProductos() {
    const disponibles = productos.filter(p => p.stock > 0);
    mostrarResultado("PRODUCTOS DISPONIBLES", disponibles);
}

function buscarPorNombre() {
    const texto = prompt("Ingresá el nombre (o parte del nombre) del producto:");
    if (!texto) return;

    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto.trim().toLowerCase())
    );
    mostrarResultado(`RESULTADOS PARA "${texto}"`, resultado);
}

function filtrarPorCategoria() {
    const categorias = [...new Set(productos.map(p => p.categoria))];
    const categoria = prompt(`Ingresá una categoría:\n${categorias.join(" / ")}`);
    if (!categoria) return;

    const existe = productos.some(p => p.categoria.toLowerCase() === categoria.trim().toLowerCase());
    if (!existe) {
        console.log(`La categoría "${categoria}" no existe`);
        alert(`La categoría "${categoria}" no existe.`);
        return;
    }

    const resultado = productos.filter(p => p.categoria.toLowerCase() === categoria.trim().toLowerCase());
    mostrarResultado(`CATEGORÍA: ${categoria.toUpperCase()}`, resultado);
}

function filtrarPorPrecioMaximo() {
    const maximo = parseFloat(prompt("¿Cuál es tu presupuesto máximo?"));
    if (isNaN(maximo) || maximo <= 0) {
        alert("Ingresá un número válido.");
        return;
    }
    const resultado = productos.filter(p => p.precio <= maximo);
    mostrarResultado(`PRODUCTOS HASTA $${maximo}`, resultado);
}

function mostrarTresMasCaros() {
    const top3 = [...productos].sort((a, b) => b.precio - a.precio).slice(0, 3);
    mostrarResultado("LOS 3 PRODUCTOS MÁS CAROS", top3);
}

function agregarCarrito() {
    const id = parseInt(prompt(`Ingresá el ID del producto a agregar:\n\n${armarListado(productos)}`));
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        console.log("No existe un producto con ese ID");
        alert("No existe un producto con ese ID.");
    } else if (producto.vender(1)) {
        carrito.push(producto);
        console.log(`${producto.nombre} agregado al carrito`);
        alert(`${producto.nombre} agregado al carrito.`);
    } else {
        console.log(`${producto.nombre} sin stock`);
        alert(`${producto.nombre} no tiene stock.`);
    }
}

function eliminarCarrito() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    const id = parseInt(prompt(`Ingresá el ID del producto a eliminar:\n\n${armarListado(carrito)}`));
    const indice = carrito.findIndex(p => p.id === id);

    if (indice !== -1) {
        const producto = carrito[indice];
        producto.stock++;
        carrito.splice(indice, 1);
        console.log(`${producto.nombre} eliminado del carrito`);
        alert(`${producto.nombre} eliminado del carrito.`);
    } else {
        console.log("Producto no encontrado en el carrito");
        alert("Ese producto no está en el carrito.");
    }
}

function calcularTotal() {
    return carrito.reduce((acc, p) => acc + p.precio, 0);
}

function mostrarCarrito() {
    if (carrito.length === 0) {
        console.log("El carrito está vacío");
        alert("El carrito está vacío.");
        return;
    }

    const lineas = carrito.map(p => `${p.nombre} - $${p.precio}`);
    const total = calcularTotal();

    console.log("CARRITO DE COMPRAS", carrito);
    console.log(`Total: $${total}`);
    alert(`CARRITO DE COMPRAS\n\n${lineas.join("\n")}\n\nTotal: $${total}`);
}

function finalizarCompra() {
    if (carrito.length === 0) {
        console.log("Saliste sin comprar nada");
        alert("¡Gracias por visitarnos!");
        return;
    }

    const total = calcularTotal();
    const totalEfectivo = total * 0.9;
    const resumen = carrito.map(p => ({ nombre: p.nombre, precio: p.precio }));

    console.log("RESUMEN DE COMPRA", resumen);
    console.log(`Total: $${total} | En efectivo (10% off): $${totalEfectivo}`);
    alert(`¡Gracias por tu compra!\n\nTotal: $${total}\nPagando en efectivo (10% off): $${totalEfectivo}`);
}

function iniciarSimulador() {
    let opcion;

    do {
        opcion = prompt(
            "TIENDA - ¿Qué querés hacer?\n\n" +
            "1. Ver productos disponibles\n" +
            "2. Buscar producto por nombre\n" +
            "3. Filtrar por categoría\n" +
            "4. Filtrar por presupuesto máximo\n" +
            "5. Ver los 3 productos más caros\n" +
            "6. Agregar producto al carrito\n" +
            "7. Eliminar producto del carrito\n" +
            "8. Ver carrito\n" +
            "0. Finalizar y salir"
        );

        switch (opcion) {
            case "1": mostrarProductos(); break;
            case "2": buscarPorNombre(); break;
            case "3": filtrarPorCategoria(); break;
            case "4": filtrarPorPrecioMaximo(); break;
            case "5": mostrarTresMasCaros(); break;
            case "6": agregarCarrito(); break;
            case "7": eliminarCarrito(); break;
            case "8": mostrarCarrito(); break;
            case "0":
            case null:
                finalizarCompra();
                opcion = "0";
                break;
            default:
                alert("Opción inválida, probá de nuevo.");
        }
    } while (opcion !== "0");
}

iniciarSimulador();