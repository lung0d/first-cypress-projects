describe('Wrong Credentials', () => {
  it('shows an error when trying to log in', () => {
    cy.visit('https://saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('1234')
    cy.get('#login-button').click()

    cy.contains('Epic sadface')
  })
})