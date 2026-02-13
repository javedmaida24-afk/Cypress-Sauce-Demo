import LoginPage from '../pages/LoginPage'

const loginPage = new LoginPage()

class LoginPage {

  visit() {
    cy.visit('https://www.saucedemo.com')
  }

  enterUsername(username) {
    cy.get('#user-name').type(username)
  }

  enterPassword(password) {
    cy.get('#password').type(password)
  }

  clickLogin() {
    cy.get('#login-button').click()
  }

}

export default LoginPage
it('Login using POM', () => {

  loginPage.visit()
  loginPage.enterUsername('standard_user')
  loginPage.enterPassword('secret_sauce')
  loginPage.clickLogin()

  cy.url().should('include', 'inventory.html')

})
