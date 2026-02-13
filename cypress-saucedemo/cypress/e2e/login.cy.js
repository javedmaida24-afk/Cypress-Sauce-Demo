describe('SauceDemo Login Tests', () => {

  it('Login with invalid credentials', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('wrong_user')
    cy.get('#password').type('wrong_pass')
    cy.get('#login-button').click()

    cy.get('[data-test="error"]').should('be.visible')

  })

})
it('Login with valid credentials', () => {

  cy.visit('https://www.saucedemo.com')

  cy.get('#user-name').type('standard_user')
  cy.get('#password').type('secret_sauce')
  cy.get('#login-button').click()

  cy.url().should('include', 'inventory.html')
  cy.get('.title').should('contain', 'Products')

})
it('Open first product and validate details', () => {

  cy.visit('https://www.saucedemo.com')

  cy.get('#user-name').type('standard_user')
  cy.get('#password').type('secret_sauce')
  cy.get('#login-button').click()

  cy.get('.inventory_item_name').first().click()

  cy.get('.inventory_details_name').should('be.visible')
  cy.get('.inventory_details_price').should('be.visible')

})
