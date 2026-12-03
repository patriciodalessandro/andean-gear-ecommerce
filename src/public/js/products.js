//botones para crear carrito si no está creado al agregar productos, a su vez incorpora cantidad
const buttons = document.querySelectorAll("[data-product-id]")
buttons.forEach(button => {
    button.addEventListener("click", async ()=>{
        try {
            const productoSeleccionado = button.dataset.productId;
            let cartId = localStorage.getItem("cartId");
            if(cartId === null){
                const response = await fetch("/api/carts", {
                    method: "POST"
                });
                if (!response.ok) {
                    throw new Error("Error al crear el carrito");
                };
                const data = await response.json();
                cartId = data.payload._id
                localStorage.setItem("cartId", cartId)
                
            }
            const addProductResponse = await fetch(`/api/carts/${cartId}/products/${productoSeleccionado}`, {
                method: "POST"
            })
            if(!addProductResponse.ok){
                throw new Error("Error al agregar el producto al carrito");
            }
            const addProductData = await addProductResponse.json();
            console.log(addProductData);
        } catch (error) {
            console.error(error)
        }
})
});

//botón que lleva a la vista del carrito si es que hubiera un carrito creado
const verCarrito = document.getElementById("verCarrito");
verCarrito.addEventListener("click", ()=>{
    const cartId = localStorage.getItem("cartId");
    if(cartId === null){
    alert("Todavía no tenés un carrito creado");
    } else{
        window.location.href = `/carts/${cartId}`;
    }
} )





