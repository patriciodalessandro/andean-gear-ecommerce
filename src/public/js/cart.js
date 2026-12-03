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
            const idCarrito = button.dataset.cartId
            const idProducto = button.dataset.productId;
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
