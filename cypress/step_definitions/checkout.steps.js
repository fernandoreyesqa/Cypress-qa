import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor'
import CheckoutPage from '../page/checkout/checkoutPage'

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

Given('que el usuario hace clic en el boton checkout', () => {
  CheckoutPage.ingresoCheckout()

})

Then('el usuario es redirigido a la página {string}', (url) => {
  CheckoutPage.validarIngresoCheckout(url)
})

When('el usuario ingresa {string} en el input de first name', (firstName) => {
  CheckoutPage.validarCamposObligatoriosFirstName(firstName);
})

When('hace clic en el boton continuar', () => {
  CheckoutPage.clickContinuar();
})

Then('el sistema mostrara mensaje de error de campos faltantes', () => {
  
})