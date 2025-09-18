describe('cart empty', () => {
  it('checks if the cart is empty after a purchase', () => {
     cy.visit('https://www.saucedemo.com')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_link').should('be.visible').click()
    cy.get('#checkout').should('be.visible').click()
    
    cy.get('#first-name').type('Mihai')
    cy.get('#last-name').type('Plamani')
    cy.get('#postal-code').type('1234')
    cy.get('#continue').should('be.visible').click()
    cy.get('#finish').should('be.visible').click()

    cy.url().should('include', '/checkout-complete.html')
    cy.get('#back-to-products').should('be.visible')
    
    cy.get('#back-to-products').click()
    cy.get('.shopping-cart-badge').should('not.exist')

    cy.get('.shopping_cart_link').should('be.visible').click()
    cy.get('.cart_quantity').should('not.exist')
    cy.get('.shopping-cart-badge').should('not.exist')
  })
})