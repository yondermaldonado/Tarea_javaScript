let productoNombre = "   teclado gamer   ";
let productoPrecio = 120000;               
let productoCantidad = 2;                  
let productoDescuento = 1000;             
let productoDisponible = true;            

function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

function calcularTotal(subtotal, descuento) {
    return subtotal - descuento;
}

let limpio = productoNombre.trim();
let nombreMayusculas = limpio.toUpperCase();
let palabraClave = limpio.toLowerCase().includes("gamer");
let categorias = ["tecnologia", "perifericos", "gaming"];
let subtotal = calcularSubtotal(productoPrecio, productoCantidad);
let totalFinal = calcularTotal(subtotal, productoDescuento);
let producto = {
    nombre: nombreMayusculas,
    precio: productoPrecio,
    cantidad: productoCantidad,
    disponible: productoDisponible,
    etiquetas: categorias
};

console.log("Producto: " + producto.nombre);
console.log("Precio unitario: " + producto.precio);
console.log("Cantidad: " + producto.cantidad);
console.log("Subtotal: " + subtotal);
console.log("Descuento: " + productoDescuento);
console.log("Total a pagar: " + totalFinal);
console.log("Producto disponible: " + producto.disponible);
console.log("Contiene palabra clave gamer: " + palabraClave);
console.log("Primera categoria: " + producto.etiquetas[2]);

if (totalFinal >= 200000 && productoDisponible === true) {
    console.log("Aplica envío gratis");
} else {
    console.log("No aplica para envío gratis");
}
