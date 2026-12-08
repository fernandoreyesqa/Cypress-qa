# language: es
Característica: carro Saucedemo
    como usuario de saucedemo
    Quiero agregar productos al carro en la pagina de productos de saucedemo

    Antecedentes:
        Dado el usuario ingresa a la página de login
        Dado que el usuario ingresa el nombre de usuario "standard_user"
        Y el usuario ingresa la contraseña
        Cuando el usuario hace clic en el boton de login

    Escenario: Visualizar ingreso al carro
        Dado que el usuario hace clic en el boton del carro
        Entonces el usuario es redirigido a la página de carro de compra

    Escenario: Visualizar un producto agregado desde el inventario
        Dado que el usuario hace clic en el add to cart de la pagina inventario
        Cuando el usuario hace clic en el ícono del carrito
        Entonces el usuario es redirigido a la página de carro de compra
        Y se visualiza el producto agregado

    Escenario:Visualizar múltiples productos en el carrito
        Dado que el usuario selecciona 2 productos al carro
        Cuando el usuario hace clic en el ícono del carrito
        Entonces El sistema mostrara 2 productos en el carro

    # ─────────────────────────────────────────────────────────────
    # BLOQUE 2: ELIMINACIÓN DE PRODUCTOS
    # ─────────────────────────────────────────────────────────────

    Escenario: Eliminar un producto del carrito
        Dado que el usuario agregar un producto y hace clic en el carro de compra
        Cuando el usuario hace clic en el ícono del carrito
        Dado que el usuario hace clic en el botón remover del carro
        Entonces el contenedor no tendra el boton remove

    # ─────────────────────────────────────────────────────────────
    # BLOQUE 3: NAVEGACIÓN DESDE EL CARRITO
    # ─────────────────────────────────────────────────────────────

    Escenario:Regresar al inventario mediante el botón "Continue Shopping"
        Dado que el usuario hace clic en el boton del carro
        Y el usuario navega a al carro de compra
        Cuando el usuario hace clic en el botón continuar shoping
        Entonces el usuario es redirigido a la página de inventario de productos

    Escenario: Los productos agregados persisten en el carrito al regresar al inventario
        Dado que el usuario agregar un producto y hace clic en el carro de compra
        Y el usuario navega a al carro de compra
        Cuando el usuario hace clic en el botón continuar shoping
        Y el usuario agrega otro producto
        Y el usuario hace clic en el ícono del carrito
        Entonces El sistema mostrara 2 productos en el carro

    Escenario: Navegar al detalle de un producto haciendo clic en su nombre desde el carrito
        Dado que el usuario agregar un producto y hace clic en el carro de compra
        Y el usuario navega a al carro de compra
        Cuando el usuario hace clic en el titulo del producto 
        Entonces el sistema redirige al usuario a la página de detalle del producto seleccionado
    
    # ─────────────────────────────────────────────────────────────
    # BLOQUE 4: INICIO DEL PROCESO DE CHECKOUT
    # ─────────────────────────────────────────────────────────────

    Escenario:Navegar al checkout con al menos un producto en el carrito
        Dado que el usuario agregar un producto y hace clic en el carro de compra
        Y el usuario navega a al carro de compra
        Cuando el usuario hace clic en el botón checkout
        Entonces el sistema redirige al usuario a la página de checkout

    # ─────────────────────────────────────────────────────────────
    # BLOQUE 5: MENÚ HAMBURGUESA DESDE EL CARRITO
    # ─────────────────────────────────────────────────────────────

    Escenario:Abrir y cerrar el menú de navegación desde la página del carrito
        Dado que el usuario navega al carro de compra
        Cuando el usuario hace clic al menu de hamburgueza
        Entonces el sistema mostrara las 4 opciones All Items, About, Logout y Reset App State