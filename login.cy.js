describe('Login', () => {
  it('logs the user in', () => {
    cy.visit('https://saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', 'saucedemo.com/inventory')
    cy.get('.shopping_cart_link').should('be.visible')
  })
})