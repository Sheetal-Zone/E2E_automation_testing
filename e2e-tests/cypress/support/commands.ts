/// <reference types="cypress" />

// Custom commands for common operations

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login with credentials
       * @example cy.login('user@example.com', 'password123')
       */
      login(email: string, password: string): Chainable<void>
      
      /**
       * Custom command to logout
       * @example cy.logout()
       */
      logout(): Chainable<void>
      
      /**
       * Custom command to navigate to a protected route
       * @example cy.navigateToProtectedRoute('/dashboard')
       */
      navigateToProtectedRoute(route: string): Chainable<void>
      
      /**
       * Custom command to wait for API response
       * @example cy.waitForApiResponse('@getUserProfile')
       */
      waitForApiResponse(alias: string): Chainable<void>
      
      /**
       * Custom command to log test step
       * @example cy.logStep('Filling login form')
       */
      logStep(message: string): Chainable<void>
    }
  }
}

// Login command
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.logStep(`Logging in with email: ${email}`)
  cy.visit('/login')
  cy.get('[data-cy="email-input"]').type(email)
  cy.get('[data-cy="password-input"]').type(password)
  cy.get('[data-cy="login-button"]').click()
  cy.url().should('not.include', '/login')
  cy.logStep('Login successful')
})

// Logout command
Cypress.Commands.add('logout', () => {
  cy.logStep('Logging out')
  cy.get('[data-cy="logout-button"]').click()
  cy.url().should('include', '/login')
  cy.logStep('Logout successful')
})

// Navigate to protected route command
Cypress.Commands.add('navigateToProtectedRoute', (route: string) => {
  cy.logStep(`Navigating to protected route: ${route}`)
  cy.visit(route)
  cy.url().should('include', '/login')
  cy.logStep('Redirected to login as expected')
})

// Wait for API response command
Cypress.Commands.add('waitForApiResponse', (alias: string) => {
  cy.logStep(`Waiting for API response: ${alias}`)
  cy.wait(alias)
  cy.logStep('API response received')
})

// Log test step command (moved to e2e.ts to avoid conflicts) 