describe('API Button Click E2E Tests', () => {
  beforeEach(() => {
    cy.logStep('Starting API button click test')
    // Login first to access protected dashboard page
    cy.login('user@example.com', 'password123')
    cy.visit('/dashboard')
  })

  it('should display dashboard with Get Profile button', () => {
    cy.logStep('Verifying dashboard and Get Profile button')
    
    // Check dashboard elements
    cy.contains('Dashboard').should('be.visible')
    cy.contains('User Profile Management').should('be.visible')
    cy.get('[data-cy="get-profile-button"]').should('be.visible')
    cy.contains('Click the button below to fetch and display your profile information from the API.').should('be.visible')
    
    // Check dashboard stats are displayed
    cy.contains('Revenue').should('be.visible')
    cy.contains('Users').should('be.visible')
    cy.contains('Orders').should('be.visible')
    cy.contains('Growth Rate').should('be.visible')
    
    cy.logStep('Dashboard and Get Profile button verified successfully')
  })

  it('should show loading state when Get Profile button is clicked', () => {
    cy.logStep('Testing loading state for Get Profile button')
    
    // Intercept API call with delay to test loading state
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
          avatar: 'https://via.placeholder.com/150'
        }
      },
      delay: 2000 // 2 second delay to see loading state
    }).as('getUserProfile')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Check loading state
    cy.contains('Loading Profile...').should('be.visible')
    cy.contains('Fetching profile data...').should('be.visible')
    
    // Button should be disabled during loading
    cy.get('[data-cy="get-profile-button"]').should('be.disabled')
    
    // Wait for API call to complete
    cy.wait('@getUserProfile')
    
    // Loading state should disappear
    cy.contains('Loading Profile...').should('not.exist')
    cy.contains('Fetching profile data...').should('not.exist')
    
    cy.logStep('Loading state working correctly')
  })

  it('should successfully fetch and display user profile data', () => {
    cy.logStep('Testing successful profile data fetch and display')
    
    // Intercept API call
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
          avatar: 'https://via.placeholder.com/150'
        }
      }
    }).as('getUserProfile')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@getUserProfile')
    
    // Check profile data is displayed
    cy.contains('Profile Information').should('be.visible')
    cy.contains('John Doe').should('be.visible')
    cy.contains('user@example.com').should('be.visible')
    cy.contains('Software Developer').should('be.visible')
    cy.contains('Engineering').should('be.visible')
    cy.contains('January 15, 2023').should('be.visible')
    
    // Check profile avatar
    cy.get('.profile-avatar img').should('be.visible')
    cy.get('.profile-avatar img').should('have.attr', 'src', 'https://via.placeholder.com/150')
    cy.get('.profile-avatar img').should('have.attr', 'alt', 'John Doe')
    
    cy.logStep('Profile data fetched and displayed successfully')
  })

  it('should handle API errors when fetching profile data', () => {
    cy.logStep('Testing API error handling for profile fetch')
    
    // Intercept API call and force error
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 500,
      body: { error: 'Internal Server Error' }
    }).as('getUserProfileError')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@getUserProfileError')
    
    // Check error message is displayed
    cy.contains('Failed to fetch profile data').should('be.visible')
    
    // Profile data should not be displayed
    cy.contains('Profile Information').should('not.exist')
    
    // Button should be enabled again
    cy.get('[data-cy="get-profile-button"]').should('not.be.disabled')
    
    cy.logStep('API error handling working correctly')
  })

  it('should validate API response structure for profile data', () => {
    cy.logStep('Testing API response structure validation')
    
    // Intercept API call with specific response structure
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
          avatar: 'https://via.placeholder.com/150'
        }
      }
    }).as('getUserProfileWithValidation')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call and validate response
    cy.wait('@getUserProfileWithValidation').then((interception) => {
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
      
      // Validate status code
      expect(interception.response?.statusCode).to.equal(200)
    })
    
    cy.logStep('API response structure validation successful')
  })

  it('should handle network timeout errors', () => {
    cy.logStep('Testing network timeout handling')
    
    // Intercept API call and force timeout
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 408,
      body: { error: 'Request Timeout' }
    }).as('getUserProfileTimeout')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@getUserProfileTimeout')
    
    // Check timeout error message
    cy.contains('Request timeout').should('be.visible')
    
    // Button should be enabled again
    cy.get('[data-cy="get-profile-button"]').should('not.be.disabled')
    
    cy.logStep('Network timeout handling working correctly')
  })

  it('should allow multiple profile fetches', () => {
    cy.logStep('Testing multiple profile fetches')
    
    // Intercept API call for first fetch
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
          avatar: 'https://via.placeholder.com/150'
        }
      }
    }).as('getUserProfileFirst')
    
    // Click Get Profile button first time
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@getUserProfileFirst')
    
    // Verify first profile is displayed
    cy.contains('John Doe').should('be.visible')
    
    // Intercept API call for second fetch with different data
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          id: 1,
          name: 'John Doe Updated',
          email: 'user@example.com',
          role: 'Senior Developer',
          department: 'Engineering',
          joinDate: '2023-01-15',
          avatar: 'https://via.placeholder.com/150'
        }
      }
    }).as('getUserProfileSecond')
    
    // Click Get Profile button second time
    cy.get('[data-cy="get-profile-button"]').click()
    cy.wait('@getUserProfileSecond')
    
    // Verify updated profile is displayed
    cy.contains('John Doe Updated').should('be.visible')
    cy.contains('Senior Developer').should('be.visible')
    
    cy.logStep('Multiple profile fetches working correctly')
  })

  it('should handle malformed API responses', () => {
    cy.logStep('Testing malformed API response handling')
    
    // Intercept API call with malformed response
    cy.intercept('GET', '**/api/user/profile', {
      statusCode: 200,
      body: {
        // Missing success property
        data: {
          // Missing required fields
          id: 1
        }
      }
    }).as('getUserProfileMalformed')
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@getUserProfileMalformed')
    
    // Check error message for malformed response
    cy.contains('Invalid response format').should('be.visible')
    
    // Profile data should not be displayed
    cy.contains('Profile Information').should('not.exist')
    
    cy.logStep('Malformed API response handling working correctly')
  })

  it('should verify console logging for API calls', () => {
    cy.logStep('Testing console logging for API calls')
    
    // Intercept API call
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
          avatar: 'https://via.placeholder.com/150'
        }
      }
    }).as('getUserProfileLogging')
    
    // Spy on console.log
    cy.window().then((win) => {
      cy.spy(win.console, 'log').as('consoleLog')
    })
    
    // Click Get Profile button
    cy.get('[data-cy="get-profile-button"]').click()
    
    // Wait for API call
    cy.wait('@getUserProfileLogging')
    
    // Verify console logging
    cy.get('@consoleLog').should('have.been.calledWith', 'DashboardComponent initialized')
    cy.get('@consoleLog').should('have.been.calledWith', 'Fetching user profile...')
    cy.get('@consoleLog').should('have.been.calledWith', 'Profile data received:', Cypress.sinon.match.object)
    
    cy.logStep('Console logging verified successfully')
  })

  afterEach(() => {
    cy.logStep('API button click test completed')
  })
}) 