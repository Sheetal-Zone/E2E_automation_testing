describe('Feedback Form E2E Tests', () => {
  beforeEach(() => {
    cy.logStep('Starting feedback form test')
    // Login first to access protected feedback page
    cy.login('user@example.com', 'password123')
    cy.visit('/feedback')
  })

  it('should display feedback form with all required elements', () => {
    cy.logStep('Verifying feedback form elements')
    
    // Check form elements exist
    cy.get('[data-cy="feedback-name-input"]').should('be.visible')
    cy.get('[data-cy="feedback-email-input"]').should('be.visible')
    cy.get('[data-cy="feedback-subject-input"]').should('be.visible')
    cy.get('[data-cy="feedback-message-input"]').should('be.visible')
    cy.get('[data-cy="feedback-submit-button"]').should('be.visible')
    
    // Check form labels
    cy.contains('Full Name *').should('be.visible')
    cy.contains('Email Address *').should('be.visible')
    cy.contains('Subject *').should('be.visible')
    cy.contains('Message *').should('be.visible')
    cy.contains('Rating *').should('be.visible')
    
    // Check rating stars
    cy.get('.star').should('have.length', 5)
    
    cy.logStep('Feedback form elements verified successfully')
  })

  it('should validate form fields and show error messages', () => {
    cy.logStep('Testing feedback form validation')
    
    // Try to submit empty form
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    // Check for validation errors
    cy.contains('Name is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
    cy.contains('Subject is required').should('be.visible')
    cy.contains('Message is required').should('be.visible')
    cy.contains('Please select a rating').should('be.visible')
    
    // Test invalid email format
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('invalid-email')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Subject')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test message for validation')
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    cy.contains('Please enter a valid email').should('be.visible')
    
    // Test minimum length requirements
    cy.get('[data-cy="feedback-email-input"]').clear().type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').clear().type('Test')
    cy.get('[data-cy="feedback-message-input"]').clear().type('Short')
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    cy.contains('Subject must be at least 5 characters').should('be.visible')
    cy.contains('Message must be at least 10 characters').should('be.visible')
    
    cy.logStep('Feedback form validation working correctly')
  })

  it('should handle star rating selection', () => {
    cy.logStep('Testing star rating functionality')
    
    // Fill form with valid data
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Subject')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test message for rating functionality')
    
    // Test rating selection
    cy.get('.star').first().click()
    cy.get('.star').first().should('have.class', 'active')
    
    // Test multiple star selection
    cy.get('.star').eq(3).click() // Click 4th star (4 stars)
    cy.get('.star').eq(0).should('have.class', 'active')
    cy.get('.star').eq(1).should('have.class', 'active')
    cy.get('.star').eq(2).should('have.class', 'active')
    cy.get('.star').eq(3).should('have.class', 'active')
    cy.get('.star').eq(4).should('not.have.class', 'active')
    
    cy.logStep('Star rating functionality working correctly')
  })

  it('should successfully submit feedback with valid data', () => {
    cy.logStep('Testing successful feedback submission')
    
    // Intercept API call
    cy.intercept('POST', '**/api/feedback', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Feedback submitted successfully',
        data: {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          subject: 'Test Feedback',
          message: 'This is a test feedback message',
          rating: 5,
          submittedAt: new Date().toISOString()
        }
      }
    }).as('submitFeedback')
    
    // Fill form with valid data
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Feedback')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test feedback message for submission testing')
    
    // Select rating
    cy.get('.star').eq(4).click() // 5 stars
    
    // Submit form
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    // Check for loading state
    cy.contains('Submitting your feedback...').should('be.visible')
    
    // Wait for API call
    cy.wait('@submitFeedback')
    
    // Check for success message
    cy.contains('Feedback submitted successfully').should('be.visible')
    
    // Verify form is reset
    cy.get('[data-cy="feedback-name-input"]').should('have.value', '')
    cy.get('[data-cy="feedback-email-input"]').should('have.value', '')
    cy.get('[data-cy="feedback-subject-input"]').should('have.value', '')
    cy.get('[data-cy="feedback-message-input"]').should('have.value', '')
    
    cy.logStep('Feedback submission successful')
  })

  it('should handle API errors during submission', () => {
    cy.logStep('Testing API error handling')
    
    // Intercept API call and force error
    cy.intercept('POST', '**/api/feedback', {
      statusCode: 500,
      body: { error: 'Internal Server Error' }
    }).as('submitFeedbackError')
    
    // Fill form with valid data
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Feedback')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test feedback message for error testing')
    
    // Select rating
    cy.get('.star').eq(4).click() // 5 stars
    
    // Submit form
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    // Wait for API call
    cy.wait('@submitFeedbackError')
    
    // Check for error message
    cy.contains('Failed to submit feedback').should('be.visible')
    
    // Verify form data is preserved
    cy.get('[data-cy="feedback-name-input"]').should('have.value', 'John Doe')
    cy.get('[data-cy="feedback-email-input"]').should('have.value', 'john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').should('have.value', 'Test Feedback')
    cy.get('[data-cy="feedback-message-input"]').should('have.value', 'This is a test feedback message for error testing')
    
    cy.logStep('API error handling working correctly')
  })

  it('should validate API response structure', () => {
    cy.logStep('Testing API response structure validation')
    
    // Intercept API call with specific response structure
    cy.intercept('POST', '**/api/feedback', (req) => {
      req.reply({
        statusCode: 200,
        body: {
          success: true,
          message: 'Feedback submitted successfully',
          data: {
            id: 1,
            name: req.body.name,
            email: req.body.email,
            subject: req.body.subject,
            message: req.body.message,
            rating: req.body.rating,
            submittedAt: new Date().toISOString()
          }
        }
      })
    }).as('submitFeedbackWithValidation')
    
    // Fill form with valid data
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Feedback')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test feedback message for API validation')
    
    // Select rating
    cy.get('.star').eq(4).click() // 5 stars
    
    // Submit form
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@submitFeedbackWithValidation').then((interception) => {
      // Validate response structure
      expect(interception.response?.body).to.have.property('success', true)
      expect(interception.response?.body).to.have.property('message')
      expect(interception.response?.body).to.have.property('data')
      expect(interception.response?.body.data).to.have.property('id')
      expect(interception.response?.body.data).to.have.property('name', 'John Doe')
      expect(interception.response?.body.data).to.have.property('email', 'john@example.com')
      expect(interception.response?.body.data).to.have.property('subject', 'Test Feedback')
      expect(interception.response?.body.data).to.have.property('rating', 5)
      expect(interception.response?.body.data).to.have.property('submittedAt')
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
    })
    
    cy.logStep('API response structure validation successful')
  })

  it('should display submitted feedback in the list', () => {
    cy.logStep('Testing submitted feedback display')
    
    // Intercept API call
    cy.intercept('POST', '**/api/feedback', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Feedback submitted successfully',
        data: {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          subject: 'Test Feedback',
          message: 'This is a test feedback message for display testing',
          rating: 5,
          submittedAt: new Date().toISOString()
        }
      }
    }).as('submitFeedbackForDisplay')
    
    // Fill and submit form
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Feedback')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test feedback message for display testing')
    cy.get('.star').eq(4).click() // 5 stars
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    cy.wait('@submitFeedbackForDisplay')
    
    // Check if submitted feedback appears in the list
    cy.contains('John Doe').should('be.visible')
    cy.contains('Test Feedback').should('be.visible')
    cy.contains('This is a test feedback message for display testing').should('be.visible')
    
    cy.logStep('Submitted feedback displayed correctly')
  })

  afterEach(() => {
    cy.logStep('Feedback form test completed')
  })
}) 