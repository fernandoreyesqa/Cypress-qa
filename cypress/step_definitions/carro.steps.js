import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor'
import CarroPage from '../page/carro/carroPage'

Before(() => {
  Cypress.on('uncaught:exception', () => false)
})  

let datos

Before(() => {
  const ambiente = Cypress.env('AMBIENTE') || 'dev'
  cy.fixture(`${ambiente}/datos.json`).then((fixture) => {
    datos = fixture
  })
})

Given('que el usuario hace clic en el boton del carro', () => {
  CarroPage.ingresoCarroCompra()
})

Then('el usuario es redirigido a la página de carro de compra', (url) => {
  CarroPage.validarIngresoCarro(url)
})

Given('que el usuario hace clic en el add to cart de la pagina inventario', () => {
  CarroPage.agregarProductoCarro()
})

Given('el usuario hace clic en el ícono del carrito', () => {
  CarroPage.ingresoCarroCompra()
})

Given('se visualiza el producto agregado', () => {
  CarroPage.visualizarProductoCarro()
})

Given('que el usuario selecciona 2 productos al carro', () => {
  CarroPage.ingresoDosProductosCarro()
})

Then('El sistema mostrara 2 productos en el carro', () => {
  CarroPage.visualizarDosProductosCarro()
})

Given('que el usuario agregar un producto y hace clic en el carro de compra', () => {
  CarroPage.agregarProductoCarro();
  CarroPage.ingresoCarroCompra();
})

Given('que el usuario hace clic en el botón remover del carro', () => {
  CarroPage.eliminarProducto()
})

Then('el contenedor no tendra el boton remove', () => {
  CarroPage.validarEliminacionProductoCarro()
})

Given('el usuario navega a al carro de compra', () => {
  CarroPage.validarIngresoCarro()
})

Given('el usuario hace clic en el botón continuar shoping', () => {
  CarroPage.clickContinuarShopping()
})

Then('el usuario es redirigido a la página de inventario de productos', () => {
  CarroPage.validarIngresoInventario()
})

Given('el usuario agrega otro producto', () => {
  CarroPage.agregarOtroProductoCarro()
})

Given('el usuario hace clic en el titulo del producto', () => {
  CarroPage.clickTituloProducto()
})

Then('el sistema redirige al usuario a la página de detalle del producto seleccionado', () => {
    CarroPage.validarIngresoDetalleProducto()
})

Given('el usuario hace clic en el botón checkout', () => {
  CarroPage.ingresoCheckout()
})

Then('el sistema redirige al usuario a la página de checkout', () => {
  CarroPage.validarIngresoCheckout()
})

Given('que el usuario navega al carro de compra', () => {
  CarroPage.ingresoCarroCompra()
})

Given('el usuario hace clic al menu de hamburgueza', () => {
  CarroPage.clickMenuHamburguesa()
})

Then('el sistema mostrara las 4 opciones All Items, About, Logout y Reset App State', () => {
  CarroPage.validarOpcionesMenu()
}  )