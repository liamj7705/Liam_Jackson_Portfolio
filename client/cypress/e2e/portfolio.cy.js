describe('Portfolio E2E', () => {
  it('loads the home page', () => {
    cy.visit('/')
    cy.contains('h1', 'Liam Jackson')
  })

  it('navigates to each page from the navbar', () => {
    cy.visit('/')
    cy.get('nav[aria-label="Main navigation"]').contains('Projects').click()
    cy.url().should('include', '#/projects')
    cy.get('nav[aria-label="Main navigation"]').contains('Education').click()
    cy.url().should('include', '#/education')
  })

  it('submits the contact form', () => {
    cy.intercept('POST', '**/api/contact*', { statusCode: 200, body: { message: 'ok' } }).as('send')
    cy.visit('/#/contact')
    cy.get('input[name="name"]').type('Cypress Tester')
    cy.get('input[name="email"]').type('test@example.com')
    cy.get('textarea[name="message"]').type('Hello from Cypress!')
    cy.contains('button', 'Send Message').click()
    cy.wait('@send')
    cy.contains('Your message was sent')
  })
})