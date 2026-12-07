const inputFirstName = '[data-test="firstName"]'
const inputLastName = '[data-test="lastName"]'
const inputPostalCode = '[data-test="postalCode"]'
const btnContinuar = '[data-test="continue"]'
const mensajeError = '.error-message-container'
const tituloOveriew = '[data-test="title"]'
const nombreProducto = '[data-test="inventory-item-name"]'
const titleProducto = '.inventory_details_desc_container'
const btnFinish = '[data-test="finish"]'
const mensajeCompra = '[data-test="complete-header"]'
const carroCompra = '#shopping_cart_container > a'
const btnCheckout = '#checkout'


class checkoutPage {

    //Se ingresa los datos del checkout fist name 
    validarCamposObligatoriosFirstName(firstName){
        cy.get(inputFirstName, {timeout: 10000}).should('be.visible').type(firstName)
    }

    //Click en el boton continuar
    clickContinuar(){
        cy.get(btnContinuar, {timeout: 10000}).should('be.visible').click()
    }

    //validar que el input postal code sea obligatorio
    validarPostalCode(firstName,lastName){
        cy.get(inputFirstName, {timeout: 10000}).should('be.visible').type(firstName)

        cy.get(inputLastName, {timeout: 10000}).should('be.visible').type(lastName)

        cy.get(inputPostalCode, {timeout: 10000}).should('be.visible')

        cy.get(btnContinuar).click()

        cy.get(mensajeError, {timeout: 10000}).should('be.visible')
    }

    //ingreso al checkout Overview
    ingresoOverview(){
        cy.get(btnContinuar, {timeout: 10000}).click()
        cy.get(tituloOveriew, {timeout: 10000}).should('be.visible')
    }

    //Ingresar al detalle del producto desde overview
    ingresoDetalleOverview(){
        cy.get(nombreProducto, {timeout: 10000}).click()

        //Se valida el ingreso al detalle
        cy.get(titleProducto, {timeout: 10000}).should('be.visible')
    }

    //Click en el boton finish
    clickFinish(){
        cy.get(btnFinish, {timeout: 10000}).click()
        cy.get(mensajeCompra, {timeout: 10000}).should('be.visible')
    }

    ingresoCheckout(){
        cy.get(carroCompra, {timeout: 10000}).click();
        cy.get(btnCheckout, {timeout: 10000}).click();
    }

    validarIngresoCheckout(url){
        cy.url().should('include', url);
    }
    
}const CheckoutPage = new checkoutPage
export default CheckoutPage