const btnCarro = "#shopping_cart_container"
const tituloCarro = "#header_container > div.header_secondary_container > span"
const cardProducto = '#cart_contents_container > div > div.cart_list > div.cart_item'
const tituloCard = '[data-test="inventory-item-name"]'
const detalleProducto = '#inventory_item_container > div > div > div.inventory_details_desc_container'
const btnCheckout = '[data-test="checkout"]'
const tituloCheckout = '[data-test="title"]'
const btnAddToCart = '#add-to-cart-sauce-labs-backpack'
const cardCarro = '.cart_item_label'
const btnCartAddToCart = '.btn_inventory'
const btnContinueShopping = '#continue-shopping'
const titleInventario = '#header_container > div.header_secondary_container > span'
const tituloProducto = '.inventory_item_name'
const containerDetalleProducto = '#inventory_item_container'
const menuHamburguesa = '#react-burger-menu-btn'
const opcionesMenu = '.bm-item.menu-item'
const menuAllItems = '#inventory_sidebar_link'
const menuAbout = '#about_sidebar_link'
const menuLogout = '#logout_sidebar_link'
const menuResetAppState = '#reset_sidebar_link'

class carroPage {

    //Se valida el ingreso a la pagina de inventario
    validarIngresoInventario(){
        cy.get(titleInventario,{timeout:10000}).should('be.visible')
    }
    //Se agrega un porducto al carro de compra
    agregarProductoCarro(){
        cy.get(btnAddToCart, { timeout: 10000 }).first().should('be.visible').click();
    }
    //Ingreso al carro de compra
    ingresoCarroCompra(){
        cy.get(btnCarro,{timeout: 10000}).should('be.visible').click();
        cy.get(tituloCarro,{timeout:10000}).should('be.visible')
    }

    //validacion de ingreso al carro de compra
    validarIngresoCarro(){
        cy.get(tituloCarro,{timeout:10000}).should('be.visible')
    }

    //Se visualiza el producto agregado al carro de compra
    visualizarProductoCarro(){
        cy.get(cardCarro,{timeout:10000}).should('be.visible');
    }

    //Eliminar producto del carro de compra
    eliminarProducto(){
        cy.contains('Remove').should('be.visible').click()
        //Se valida que la card no aparesca al momento de elminar el producto
        cy.get(cardProducto).should('not.exist')
    }
    //Se ingresa al detalle del producto
    ingresarDetalleCarro(){
        cy.get(tituloCard, {timeout: 10000}).should('be.visible').click()
        //Se valida el ingreso al detalle del procuto
        cy.get(detalleProducto, {timeout: 10000}).should('be.visible')
    }

    //Eliminar porducto del carro desde el detalle
    eliminarProductoDetalle(){
        cy.contains('Remove').should('be.visible').click()

        cy.contains('Remove').should('not.exist')
    }

    //Ingresar al checkout
    ingresoCheckout(){
        cy.get(btnCheckout, {timeout: 10000}).click()
        
    }

    //Se agrega 2 productos al carro de compra
    ingresoDosProductosCarro() {
        cy.get(btnCartAddToCart, { timeout: 10000 }).first().should('be.visible').click();

        cy.get(btnCartAddToCart, { timeout: 10000 }).eq(1).should('be.visible').click();
    }

    //Se visualiza 2 productos en el carro de compra
    visualizarDosProductosCarro(){
        cy.get(cardCarro,{timeout:10000}).should('have.length',2);
    }

    //Se valida la eliminacion de un producto del carro de compra
    validarEliminacionProductoCarro(){
        cy.contains('Remove').should('not.exist')
    }

    //Se hace clic en el boton continuar shopping
    clickContinuarShopping(){
        cy.get(btnContinueShopping, {timeout: 10000}).should('be.visible').click()
    }
    //Se agrega otro producto al carro de compra
    agregarOtroProductoCarro(){
        cy.get(btnCartAddToCart, { timeout: 10000 }).eq(5).should('be.visible').click();
    }   
    //Se hace clic en el titulo del producto
    clickTituloProducto(){
        cy.get(tituloProducto, {timeout: 10000}).should('be.visible').click()
    }
    //Se valida el detalle del producto
    validarIngresoDetalleProducto(){
        cy.get(containerDetalleProducto, {timeout: 10000}).should('be.visible')
    }
    //Se valida el ingreso al checkou
    validarIngresoCheckout(){
        cy.get(tituloCheckout).should('be.visible')
    }

    //Ingreso al menu de hamburguesa
    clickMenuHamburguesa(){
        cy.get(menuHamburguesa, {timeout: 10000}).should('be.visible').click();
    }

    //validar las opciones del menu de hamburguesa
    validarOpcionesMenu(){
        cy.get(menuAllItems, {timeout: 10000}).should('be.visible');
        cy.get(menuAbout, {timeout: 10000}).should('be.visible');
        cy.get(menuLogout, {timeout: 10000}).should('be.visible');
        cy.get(menuResetAppState, {timeout: 10000}).should('be.visible');
    }


}const CarroPage = new carroPage
export default CarroPage