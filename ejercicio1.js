import fs from 'fs';
function extraerProductos()
{
    const contenido = fs.readFileSync('./productos.json', 'utf-8');
    const productosArray = JSON.parse(contenido);
    productosArray.forEach(e => {
        console.log("Producto " + e.id + "\nnombre: " + e.nombre + "\nprecio: $" + e.precio + "\n");
    });
}


function agregarProducto(a, b)
{
    console.log(fs.readFileSync('./productosCopy.json', 'utf-8'))
    const productos = JSON.parse(fs.readFileSync("productos.json","utf8"));
    const nuevoProducto={
        id: 10,
        nombre: a,
        precio: b
    }
    productos.push(nuevoProducto);
    fs.writeFileSync("productos.json", JSON.stringify(productos, null, 2));
        console.log(fs.readFileSync('./productosCopy.json', 'utf-8'))


}


export {extraerProductos , agregarProducto};

