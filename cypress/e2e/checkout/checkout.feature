# language: es
Característica: checkout Saucedemo
    como usuario de saucedemo
    Quiero realizar el checkout de un producto

    Antecedentes:
        Dado el usuario ingresa a la página de login
        Dado que el usuario ingresa el nombre de usuario "standard_user"
        Y el usuario ingresa la contraseña
        Cuando el usuario hace clic en el boton de login
  
    Escenario:Visualizar ingreso al checkout
        Dado que el usuario hace clic en el boton checkout
        Entonces el usuario es redirigido a la página "https://www.saucedemo.com/checkout-step-one.html"
    
    Escenario: Se ingresa texto solo el first name en el checkout
        Dado que el usuario hace clic en el boton checkout
        Entonces el usuario es redirigido a la página "https://www.saucedemo.com/checkout-step-one.html"
        Y el usuario ingresa "prueba" en el input de first name
        Y hace clic en el boton continuar
        Entonces el sistema mostrara mensaje de error de campos faltantes