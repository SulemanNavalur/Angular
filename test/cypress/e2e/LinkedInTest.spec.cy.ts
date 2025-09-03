describe('Validate Angular Material Application ', () => {

  /*before(() => {
    cy.visit('https://material.angular.io/cdk/clipboard/overview') 
  }),
  
  it('Verify the page title', () => {
    cy.title().should('eq', 'Clipboard | Angular Material')
    cy.contains('Guides')
    cy.screenshot()
})*/

  it('Verify the page Linkedin1', () => {
    cy.visit('https://www.amazon.in/')
    cy.get('#twotabsearchtextbox').type("Laptop")
    cy.screenshot()
  })
 })