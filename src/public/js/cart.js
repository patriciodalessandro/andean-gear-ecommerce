const vaciarCarrito = document.getElementById("vaciarCarrito");
if(vaciarCarrito){
    vaciarCarrito.addEventListener("click", async ()=>{
        try {
            const idCarrito = vaciarCarrito.dataset.cartId;
            const response = await fetch(`/api/carts/${idCarrito}`,{
                        method: "DELETE"
                    });
            
            if(!response.ok){
                throw new Error("Error al intentar vaciar el carrito");
            }
            window.location.reload();
        } catch (error) {
            console.error(error)
        }})
};

const eliminarProducto = document.querySelectorAll(".eliminarProducto");
eliminarProducto.forEach(button => {
    button.addEventListener("click", async ()=>{
        try {
            const contenedor = button.closest("li");
            const idCarrito = contenedor.dataset.cartId;
            const idProducto = contenedor.dataset.productId;
            const response = await fetch(`/api/carts/${idCarrito}/products/${idProducto}`,{
                        method: "DELETE"
                    });
                if(!response.ok){
                    throw new Error("error al intentar eliminar el producto del carrito")
                } else{
                    window.location.reload();} 

        } catch (error) {
            console.error(error)
        }
    })
});

async function actualizarCantidad (idCarrito, idProducto, cantidad){
    try {
        const entero = Number.isInteger(cantidad);
        if(!entero || cantidad < 1){
            throw new Error("error: solo se admiten valores enteros positivos")
        };
        const response = await fetch(`/api/carts/${idCarrito}/products/${idProducto}`,{
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({quantity:cantidad})
                });
        if(!response.ok){
                    throw new Error("error al intentar actualizar cantidad del producto del carrito")
                }
        return true;
    } catch (error) {
        console.error(error)
        return false;
    }

}

const modificarCantidad = document.querySelectorAll(".modificarCantidad");
modificarCantidad.forEach(button =>{
    button.addEventListener("click", async ()=>{
        try {
            const contenedor = button.closest("li");
            const idCarrito = contenedor.dataset.cartId;
            const idProducto = contenedor.dataset.productId;
            const input = contenedor.querySelector(".cantidadProducto");
            let cantidad = Number(input.value);
            const entero = Number.isInteger(cantidad);
            if(!entero || cantidad < 1){
                throw new Error("error: solo se admiten valores enteros positivos")
            };
            const accion = button.dataset.action;
            if(accion === "decrementar"){
                if(cantidad > 1){
                    cantidad --
                };
            } else if(accion === "incrementar"){
                cantidad++
            };
            const actualizar = await actualizarCantidad(idCarrito, idProducto, cantidad);
            if(actualizar){
                input.value = cantidad;
                input.dataset.quantity = cantidad;
                calcularTotal();
            } 
        } catch (error) {
            console.error(error)
        }
    })
})

const inputCantidad = document.querySelectorAll(".cantidadProducto")
inputCantidad.forEach(input=>{
    input.addEventListener("change", async ()=>{
        try {
            const contenedor = input.closest("li");
            const idCarrito = contenedor.dataset.cartId;
            const idProducto = contenedor.dataset.productId;
            const cantidad = Number(input.value);
            const actualizar = await actualizarCantidad(idCarrito, idProducto, cantidad);
            if(actualizar){
                input.dataset.quantity = cantidad;
                calcularTotal();
            } else {
                input.value = input.dataset.quantity;
            };
        } catch (error) {
            console.error(error)
        }
        
    })
})

function calcularTotal () {
    const productos = document.querySelectorAll("li[data-price]");
    let total = 0;
    productos.forEach(producto=>{
        const precio = Number(producto.dataset.price);
        const input = producto.querySelector(".cantidadProducto");
        const ultimaCantidad = Number(input.dataset.quantity);
        total += precio * ultimaCantidad;
    })
    const totalCarrito = document.getElementById("totalCarrito")
    totalCarrito.textContent = total;
}
// 1. Seleccioná el botón mediante su ID.
// 2. Comprobá que exista antes de asignarle el evento click, como hicimos con vaciarCarrito.
// 3. Recuperá el ID del carrito.
// 4. Solicitá una confirmación al usuario.
// 5. Si confirma, realizá la petición DELETE.
// 6. Validá la respuesta.
// 7. Mostrá un mensaje de compra simulada exitosa y recargá la página.
// Para solicitar la confirmación podemos utilizar confirm(), un método nativo de JavaScr
const finalizarCompra = document.getElementById("finalizarCompra");
if(finalizarCompra){
    finalizarCompra.addEventListener("click", async ()=>{
        try {
            const idCartToDelete = finalizarCompra.dataset.cartId;
            const confirmar = confirm("¿Deseás continuar?");
            if(confirmar){
                const response = await fetch(`/api/carts/${idCartToDelete}`,{
                            method: "DELETE"
                        });
                        if(!response.ok){
                        throw new Error("Error al intentar finalizar la compra");
                    }
                    alert("Compra simulada realizada con éxito");
                    window.location.reload();
            }
        } catch (error) {
            console.error(error);
        }
    })
}