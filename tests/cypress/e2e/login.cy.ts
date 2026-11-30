describe('Quality demo login', () => {
  it('accepts valid credentials', () => {
    cy.visit('/');
    cy.get('#email').type('qa@example.com');
    cy.get('#password').type('Password123!');
    cy.get('#login').click();
    cy.get('#message').should('have.text', 'Welcome, QA user');
  });

  it('rejects invalid credentials', () => {
    cy.visit('/');
    cy.get('#email').type('bad@example.com');
    cy.get('#password').type('wrong');
    cy.get('#login').click();
    cy.get('#message').should('have.text', 'Invalid credentials');
  });
});
