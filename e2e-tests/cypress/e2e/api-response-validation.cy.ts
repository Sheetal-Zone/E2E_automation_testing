describe('API Response Validation E2E Tests', () => {
  beforeEach(() => {
    cy.logStep('Starting API response validation test')
    // Login first to access protected pages
    cy.login('user@example.com', 'password123')
  })

  it('should validate login API response structure', () => {
    cy.logStep('Testing login API response structure validation')
    
    // Logout first to test login
    cy.get('[data-cy="logout-button"]').click()
    cy.url().should('include', '/login')
    
    // Intercept login API call
    cy.intercept('POST', '**/auth/login', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Login successful',
        data: {
          token: 'mock-jwt-token-12345',
          user: {
            id: 1,
            name: 'John Doe',
            email: 'user@example.com',
            role: 'user'
          }
        }
      }
    }).as('loginApi')
    
    // Perform login
    cy.get('[data-cy="email-input"]').type('user@example.com')
    cy.get('[data-cy="password-input"]').type('password123')
    cy.get('[data-cy="login-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@loginApi').then((interception) => {
      // Validate response structure
      expect(interception.response?.body).to.have.property('success', true)
      expect(interception.response?.body).to.have.property('message')
      expect(interception.response?.body).to.have.property('data')
      expect(interception.response?.body.data).to.have.property('token')
      expect(interception.response?.body.data).to.have.property('user')
      expect(interception.response?.body.data.user).to.have.property('id', 1)
      expect(interception.response?.body.data.user).to.have.property('name', 'John Doe')
      expect(interception.response?.body.data.user).to.have.property('email', 'user@example.com')
      expect(interception.response?.body.data.user).to.have.property('role', 'user')
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
      
      // Validate request body
      expect(interception.request?.body).to.have.property('email', 'user@example.com')
      expect(interception.request?.body).to.have.property('password', 'password123')
    })
    
    cy.logStep('Login API response structure validation successful')
  })

  it('should validate feedback submission API response structure', () => {
    cy.logStep('Testing feedback submission API response structure')
    
    cy.visit('/feedback')
    
    // Intercept feedback API call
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
          submittedAt: new Date().toISOString(),
          status: 'pending'
        }
      }
    }).as('feedbackApi')
    
    // Fill and submit feedback form
    cy.get('[data-cy="feedback-name-input"]').type('John Doe')
    cy.get('[data-cy="feedback-email-input"]').type('john@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Feedback')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test feedback message for API validation')
    cy.get('.star').eq(4).click() // 5 stars
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@feedbackApi').then((interception) => {
      // Validate response structure
      expect(interception.response?.body).to.have.property('success', true)
      expect(interception.response?.body).to.have.property('message')
      expect(interception.response?.body).to.have.property('data')
      expect(interception.response?.body.data).to.have.property('id', 1)
      expect(interception.response?.body.data).to.have.property('name', 'John Doe')
      expect(interception.response?.body.data).to.have.property('email', 'john@example.com')
      expect(interception.response?.body.data).to.have.property('subject', 'Test Feedback')
      expect(interception.response?.body.data).to.have.property('message', 'This is a test feedback message')
      expect(interception.response?.body.data).to.have.property('rating', 5)
      expect(interception.response?.body.data).to.have.property('submittedAt')
      expect(interception.response?.body.data).to.have.property('status', 'pending')
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
      
      // Validate request body
      expect(interception.request?.body).to.have.property('name', 'John Doe')
      expect(interception.request?.body).to.have.property('email', 'john@example.com')
      expect(interception.request?.body).to.have.property('subject', 'Test Feedback')
      expect(interception.request?.body).to.have.property('rating', 5)
    })
    
    cy.logStep('Feedback API response structure validation successful')
  })

  it('should validate user profile API response structure', () => {
    cy.logStep('Testing user profile API response structure')
    
    cy.visit('/dashboard')
    
    // Intercept profile API call
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          id: 1,
          name: 'John Doe',
          email: 'user@example.com',
          role: 'Software Developer',
          department: 'Engineering',
          joinDate: '2023-01-15',
          avatar: 'https://via.placeholder.com/150',
          skills: ['JavaScript', 'Angular', 'TypeScript'],
          projects: [
            {
              id: 1,
              name: 'Web Application',
              status: 'active'
            }
          ]
        }
      }
    }).as('profileApi')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@profileApi').then((interception) => {
      // Validate response structure
      expect(interception.response?.body).to.have.property('success', true)
      expect(interception.response?.body).to.have.property('data')
      expect(interception.response?.body.data).to.have.property('id', 1)
      expect(interception.response?.body.data).to.have.property('name', 'John Doe')
      expect(interception.response?.body.data).to.have.property('email', 'user@example.com')
      expect(interception.response?.body.data).to.have.property('role', 'Software Developer')
      expect(interception.response?.body.data).to.have.property('department', 'Engineering')
      expect(interception.response?.body.data).to.have.property('joinDate', '2023-01-15')
      expect(interception.response?.body.data).to.have.property('avatar', 'https://via.placeholder.com/150')
      expect(interception.response?.body.data).to.have.property('skills').that.is.an('array')
      expect(interception.response?.body.data).to.have.property('projects').that.is.an('array')
      
      // Validate skills array
      expect(interception.response?.body.data.skills).to.include('JavaScript')
      expect(interception.response?.body.data.skills).to.include('Angular')
      expect(interception.response?.body.data.skills).to.include('TypeScript')
      
      // Validate projects array
      expect(interception.response?.body.data.projects[0]).to.have.property('id', 1)
      expect(interception.response?.body.data.projects[0]).to.have.property('name', 'Web Application')
      expect(interception.response?.body.data.projects[0]).to.have.property('status', 'active')
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
    })
    
    cy.logStep('Profile API response structure validation successful')
  })

  it('should handle API response with missing required fields', () => {
    cy.logStep('Testing API response with missing required fields')
    
    cy.visit('/dashboard')
    
    // Intercept profile API call with missing fields
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          id: 1,
          // Missing name, email, role, etc.
        }
      }
    }).as('profileApiMissingFields')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@profileApiMissingFields')
    
    // Should show error for missing required fields
    cy.contains('Invalid response format').should('be.visible')
    
    cy.logStep('Missing required fields handling working correctly')
  })

  it('should handle API response with malformed data types', () => {
    cy.logStep('Testing API response with malformed data types')
    
    cy.visit('/dashboard')
    
    // Intercept profile API call with wrong data types
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          id: 'not-a-number', // Should be number
          name: 123, // Should be string
          email: true, // Should be string
          role: null, // Should be string
          department: undefined, // Should be string
          joinDate: 'invalid-date', // Should be valid date
          avatar: 456 // Should be string
        }
      }
    }).as('profileApiWrongTypes')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@profileApiWrongTypes')
    
    // Should show error for malformed data types
    cy.contains('Invalid data format').should('be.visible')
    
    cy.logStep('Malformed data types handling working correctly')
  })

  it('should handle API response with different HTTP status codes', () => {
    cy.logStep('Testing API response with different HTTP status codes')
    
    cy.visit('/dashboard')
    
    // Test 400 Bad Request
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 400,
      body: { error: 'Bad Request', message: 'Invalid parameters' }
    }).as('profileApi400')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApi400')
    cy.contains('Bad request').should('be.visible')
    
    // Test 401 Unauthorized
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 401,
      body: { error: 'Unauthorized', message: 'Invalid token' }
    }).as('profileApi401')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApi401')
    cy.contains('Unauthorized').should('be.visible')
    
    // Test 403 Forbidden
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 403,
      body: { error: 'Forbidden', message: 'Access denied' }
    }).as('profileApi403')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApi403')
    cy.contains('Access denied').should('be.visible')
    
    // Test 404 Not Found
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 404,
      body: { error: 'Not Found', message: 'Profile not found' }
    }).as('profileApi404')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApi404')
    cy.contains('Profile not found').should('be.visible')
    
    // Test 500 Internal Server Error
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 500,
      body: { error: 'Internal Server Error', message: 'Server error occurred' }
    }).as('profileApi500')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApi500')
    cy.contains('Server error').should('be.visible')
    
    cy.logStep('Different HTTP status codes handling working correctly')
  })

  it('should handle API response with empty or null data', () => {
    cy.logStep('Testing API response with empty or null data')
    
    cy.visit('/dashboard')
    
    // Test empty data array
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: []
      }
    }).as('profileApiEmptyArray')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApiEmptyArray')
    cy.contains('No profile data available').should('be.visible')
    
    // Test null data
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: null
      }
    }).as('profileApiNullData')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApiNullData')
    cy.contains('No profile data available').should('be.visible')
    
    // Test empty object
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: {}
      }
    }).as('profileApiEmptyObject')
    
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@profileApiEmptyObject')
    cy.contains('Incomplete profile data').should('be.visible')
    
    cy.logStep('Empty or null data handling working correctly')
  })

  it('should handle API response with large data payloads', () => {
    cy.logStep('Testing API response with large data payloads')
    
    cy.visit('/dashboard')
    
    // Create large data payload
    const largeProfileData = {
      id: 1,
      name: 'John Doe',
      email: 'user@example.com',
      role: 'Software Developer',
      department: 'Engineering',
      joinDate: '2023-01-15',
      avatar: 'https://via.placeholder.com/150',
      skills: Array(100).fill('Skill').map((skill, index) => `${skill} ${index + 1}`),
      projects: Array(50).fill(null).map((_, index) => ({
        id: index + 1,
        name: `Project ${index + 1}`,
        status: index % 2 === 0 ? 'active' : 'completed',
        description: 'A'.repeat(1000) // Large description
      })),
      activities: Array(200).fill(null).map((_, index) => ({
        id: index + 1,
        type: 'activity',
        timestamp: new Date().toISOString(),
        description: 'Activity description'
      }))
    }
    
    // Intercept profile API call with large payload
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: largeProfileData
      }
    }).as('profileApiLargePayload')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@profileApiLargePayload').then((interception) => {
      // Validate response structure
      expect(interception.response?.body).to.have.property('success', true)
      expect(interception.response?.body).to.have.property('data')
      expect(interception.response?.body.data.skills).to.have.length(100)
      expect(interception.response?.body.data.projects).to.have.length(50)
      expect(interception.response?.body.data.activities).to.have.length(200)
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
    })
    
    // Should still display the profile data
    cy.contains('John Doe').should('be.visible')
    cy.contains('Software Developer').should('be.visible')
    
    cy.logStep('Large data payload handling working correctly')
  })

  it('should handle API response with special characters and encoding', () => {
    cy.logStep('Testing API response with special characters and encoding')
    
    cy.visit('/feedback')
    
    // Intercept feedback API call with special characters
    cy.intercept('POST', '**/api/feedback', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Feedback submitted successfully',
        data: {
          id: 1,
          name: 'José María O\'Connor-Smith',
          email: 'josé.maría@example.com',
          subject: 'Test Feedback with Special Characters: áéíóú ñ ç',
          message: 'This is a test message with special characters: áéíóú ñ ç € £ ¥ © ® ™',
          rating: 5,
          submittedAt: new Date().toISOString(),
          status: 'pending'
        }
      }
    }).as('feedbackApiSpecialChars')
    
    // Fill and submit feedback form with special characters
    cy.get('[data-cy="feedback-name-input"]').type('José María O\'Connor-Smith')
    cy.get('[data-cy="feedback-email-input"]').type('josé.maría@example.com')
    cy.get('[data-cy="feedback-subject-input"]').type('Test Feedback with Special Characters: áéíóú ñ ç')
    cy.get('[data-cy="feedback-message-input"]').type('This is a test message with special characters: áéíóú ñ ç € £ ¥ © ® ™')
    cy.get('.star').eq(4).click() // 5 stars
    cy.get('[data-cy="feedback-submit-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@feedbackApiSpecialChars').then((interception) => {
      // Validate response structure with special characters
      expect(interception.response?.body.data).to.have.property('name', 'José María O\'Connor-Smith')
      expect(interception.response?.body.data).to.have.property('email', 'josé.maría@example.com')
      expect(interception.response?.body.data).to.have.property('subject', 'Test Feedback with Special Characters: áéíóú ñ ç')
      expect(interception.response?.body.data).to.have.property('message', 'This is a test message with special characters: áéíóú ñ ç € £ ¥ © ® ™')
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
    })
    
    cy.logStep('Special characters and encoding handling working correctly')
  })

  it('should validate API response headers', () => {
    cy.logStep('Testing API response headers validation')
    
    cy.visit('/dashboard')
    
    // Intercept profile API call with specific headers
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      headers: {
        'content-type': 'application/json',
        'cache-control': 'no-cache',
        'x-api-version': '1.0',
        'x-request-id': 'test-request-123'
      },
      body: {
        success: true,
        data: {
          id: 1,
          name: 'John Doe',
          email: 'user@example.com',
          role: 'Software Developer',
          department: 'Engineering',
          joinDate: '2023-01-15',
          avatar: 'https://via.placeholder.com/150'
        }
      }
    }).as('profileApiWithHeaders')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call and validate headers
    cy.wait('@profileApiWithHeaders').then((interception) => {
      // Validate response headers
      expect(interception.response?.headers).to.have.property('content-type', 'application/json')
      expect(interception.response?.headers).to.have.property('cache-control', 'no-cache')
      expect(interception.response?.headers).to.have.property('x-api-version', '1.0')
      expect(interception.response?.headers).to.have.property('x-request-id', 'test-request-123')
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
    })
    
    cy.logStep('API response headers validation successful')
  })

  afterEach(() => {
    cy.logStep('API response validation test completed')
  })
}) 