describe('My First Test', () => {
  it('Visits the initial project page', () => {
    cy.visit('/')
    cy.contains('My Changes are Angular')
  }),
  it('Visits the initial project page', () => {
    cy.visit('/')
    cy.contains('Angular')
  }),
  it('Visits the initial project page', () => {
    cy.visit('/')
    cy.contains('Hello')
  })
})
