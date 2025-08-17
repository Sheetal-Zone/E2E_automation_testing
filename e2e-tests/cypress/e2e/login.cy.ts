describe('Login Page E2E Tests', () => {
  beforeEach(() => {
    cy.logStep('Starting login test')
    cy.visit('/login')
  })

  it('should display login form with all required elements', () => {
    cy.logStep('Verifying login form elements')
    
    // Check form elements exist
    cy.get('[data-cy="email-input"]').should('be.visible')
    cy.get('[data-cy="password-input"]').should('be.visible')
    cy.get('[data-cy="login-button"]').should('be.visible')
    
    // Check form labels
    cy.contains('Email Address').should('be.visible')
    cy.contains('Password').should('be.visible')
    
    // Check demo credentials are displayed
    cy.contains('Demo Credentials:').should('be.visible')
    cy.contains('user@example.com / password123').should('be.visible')
    cy.contains('admin@example.com / admin123').should('be.visible')
    
    cy.logStep('Login form elements verified successfully')
  })

  it('should validate form fields and show error messages', () => {
    cy.logStep('Testing form validation')
    
    // Try to submit empty form - button should be disabled
    cy.get('[data-cy="login-button"]').should('be.disabled')
    
    // Fill in email only - button should still be disabled
    cy.get('[data-cy="email-input"]').type('test@example.com')
    cy.get('[data-cy="login-button"]').should('be.disabled')
    
    // Clear email and fill password only - button should still be disabled
    cy.get('[data-cy="email-input"]').clear()
    cy.get('[data-cy="password-input"]').type('password123')
    cy.get('[data-cy="login-button"]').should('be.disabled')
    
    // Fill both fields - button should be enabled
    cy.get('[data-cy="email-input"]').type('test@example.com')
    cy.get('[data-cy="login-button"]').should('not.be.disabled')
    
    // Test invalid email format
    cy.get('[data-cy="email-input"]').type('invalid-email')
    cy.get('[data-cy="password-input"]').type('password123')
    cy.get('[data-cy="login-button"]').click()
    
    cy.contains('Please enter a valid email').should('be.visible')
    
    // Test password minimum length
    cy.get('[data-cy="email-input"]').clear().type('user@example.com')
    cy.get('[data-cy="password-input"]').clear().type('123')
    cy.get('[data-cy="login-button"]').click()
    
    cy.contains('Password must be at least 6 characters').should('be.visible')
    
    cy.logStep('Form validation working correctly')
  })

  it('should show error message for invalid credentials', () => {
    cy.logStep('Testing invalid credentials')
    
    // Fill form with invalid credentials
    cy.get('[data-cy="email-input"]').type('invalid@example.com')
    cy.get('[data-cy="password-input"]').type('wrongpassword')
    cy.get('[data-cy="login-button"]').click()
    
    // Check for error message
    cy.contains('Invalid email or password').should('be.visible')
    
    // Verify we're still on login page
    cy.url().should('include', '/login')
    
    cy.logStep('Invalid credentials handled correctly')
  })

  it('should successfully login with valid user credentials', () => {
    cy.logStep('Testing valid user login')
    
    // Fill form with valid user credentials
    cy.get('[data-cy="email-input"]').type('user@example.com')
    cy.get('[data-cy="password-input"]').type('password123')
    cy.get('[data-cy="login-button"]').click()
    
    // Check for loading state
    cy.contains('Logging in...').should('be.visible')
    
    // Check for success message
    cy.contains('Login successful! Redirecting...').should('be.visible')
    
    // Wait for redirect and verify we're logged in (with timeout for 1-second delay)
    cy.url({ timeout: 5000 }).should('not.include', '/login')
    cy.url().should('include', '/home')
    
    // Verify navigation bar is visible (indicating logged in state)
    cy.get('nav').should('be.visible')
    cy.contains('Home').should('be.visible')
    cy.contains('Dashboard').should('be.visible')
    cy.contains('Profile').should('be.visible')
    cy.contains('Feedback').should('be.visible')
    cy.get('[data-cy="logout-button"]').should('be.visible')
    
    cy.logStep('User login successful')
  })

  it('should successfully login with valid admin credentials', () => {
    cy.logStep('Testing valid admin login')
    
    // Fill form with valid admin credentials
    cy.get('[data-cy="email-input"]').type('admin@example.com')
    cy.get('[data-cy="password-input"]').type('admin123')
    cy.get('[data-cy="login-button"]').click()
    
    // Check for loading state
    cy.contains('Logging in...').should('be.visible')
    
    // Check for success message
    cy.contains('Login successful! Redirecting...').should('be.visible')
    
    // Wait for redirect and verify we're logged in (with timeout for 1-second delay)
    cy.url({ timeout: 5000 }).should('not.include', '/login')
    cy.url().should('include', '/home')
    
    // Verify navigation bar is visible
    cy.get('nav').should('be.visible')
    cy.get('[data-cy="logout-button"]').should('be.visible')
    
    cy.logStep('Admin login successful')
  })

  it('should handle network errors gracefully', () => {
    cy.logStep('Testing network error handling')
    
    // Intercept API call and force error
    cy.intercept('POST', '**/auth/login', {
      statusCode: 500,
      body: { error: 'Internal Server Error' }
    }).as('loginError')
    
    // Fill form with valid credentials
    cy.get('[data-cy="email-input"]').type('user@example.com')
    cy.get('[data-cy="password-input"]').type('password123')
    cy.get('[data-cy="login-button"]').click()
    
    // Wait for API call
    cy.wait('@loginError')
    
    // Check for error message
    cy.contains('Login failed. Please try again.').should('be.visible')
    
    // Verify we're still on login page
    cy.url().should('include', '/login')
    
    cy.logStep('Network error handled correctly')
  })

  it('should clear form data after successful login', () => {
    cy.logStep('Testing form data clearing')
    
    // Fill form with valid credentials
    cy.get('[data-cy="email-input"]').type('user@example.com')
    cy.get('[data-cy="password-input"]').type('password123')
    cy.get('[data-cy="login-button"]').click()
    
    // Wait for redirect (with timeout for 1-second delay)
    cy.url({ timeout: 5000 }).should('not.include', '/login')
    
    // Logout and go back to login
    cy.get('[data-cy="logout-button"]').click()
    cy.visit('/login')
    
    // Verify form is cleared
    cy.get('[data-cy="email-input"]').should('have.value', '')
    cy.get('[data-cy="password-input"]').should('have.value', '')
    
    cy.logStep('Form data cleared after login')
  })
}) 