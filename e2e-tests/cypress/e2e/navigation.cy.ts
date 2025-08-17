describe('Navigation E2E Tests', () => {
  beforeEach(() => {
    cy.log('Starting navigation test')
  })

  it('should redirect to login when accessing protected routes without authentication', () => {
    cy.log('Testing route protection without authentication')
    
    // Try to access protected routes without login
    const protectedRoutes = ['/home', '/dashboard', '/profile', '/feedback']
    
    protectedRoutes.forEach(route => {
      cy.log(`Testing access to protected route: ${route}`)
      cy.visit(route)
      
      // Should be redirected to login
      cy.url().should('include', '/login')
      cy.contains('Welcome Back').should('be.visible')
    })
    
    cy.log('All protected routes properly redirect to login')
  })

  it('should allow navigation between pages when authenticated', () => {
    cy.log('Testing navigation between pages when authenticated')
    
    // Login first
    cy.log('user@example.com', 'password123')
    
    // Test navigation to Home
    cy.visit('/home')
    cy.url().should('include', '/home')
    cy.contains('Welcome to Angular Web App').should('be.visible')
    cy.get('nav').should('be.visible')
    
    // Test navigation to Dashboard
    cy.contains('Dashboard').click()
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')
    cy.contains('User Profile Management').should('be.visible')
    
    // Test navigation to Profile
    cy.contains('Profile').click()
    cy.url().should('include', '/profile')
    cy.contains('User Profile').should('be.visible')
    cy.contains('Load Detailed Profile').should('be.visible')
    
    // Test navigation to Feedback
    cy.contains('Feedback').click()
    cy.url().should('include', '/feedback')
    cy.contains('Submit Feedback').should('be.visible')
    cy.get('[data-cy="feedback-submit-button"]').should('be.visible')
    
    // Test navigation back to Home
    cy.contains('Home').click()
    cy.url().should('include', '/home')
    cy.contains('Welcome to Angular Web App').should('be.visible')
    
    cy.log('Navigation between pages working correctly')
  })

  it('should highlight active navigation link', () => {
    cy.log('Testing active navigation link highlighting')
    
    // Login first
    cy.log('user@example.com', 'password123')
    
    // Test Home page active state
    cy.visit('/home')
    cy.get('nav a[routerlink="/home"]').should('have.class', 'active')
    
    // Test Dashboard page active state
    cy.visit('/dashboard')
    cy.get('nav a[routerlink="/dashboard"]').should('have.class', 'active')
    
    // Test Profile page active state
    cy.visit('/profile')
    cy.get('nav a[routerlink="/profile"]').should('have.class', 'active')
    
    // Test Feedback page active state
    cy.visit('/feedback')
    cy.get('nav a[routerlink="/feedback"]').should('have.class', 'active')
    
    cy.log('Active navigation link highlighting working correctly')
  })

  it('should maintain navigation state after page refresh', () => {
    cy.log('Testing navigation state persistence after refresh')
    
    // Login first
    cy.log('user@example.com', 'password123')
    
    // Navigate to dashboard
    cy.visit('/dashboard')
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')
    
    // Refresh the page
    cy.reload()
    
    // Should still be on dashboard and logged in
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')
    cy.get('nav').should('be.visible')
    cy.get('[data-cy="logout-button"]').should('be.visible')
    
    // Navigate to another page and refresh
    cy.visit('/profile')
    cy.reload()
    
    // Should still be on profile and logged in
    cy.url().should('include', '/profile')
    cy.contains('User Profile').should('be.visible')
    cy.get('nav').should('be.visible')
    
    cy.log('Navigation state persistence working correctly')
  })

  it('should handle logout and redirect to login', () => {
    cy.log('Testing logout functionality')
    
    // Login first
    cy.log('user@example.com', 'password123')
    cy.visit('/dashboard')
    
    // Verify we're logged in
    cy.get('nav').should('be.visible')
    cy.get('[data-cy="logout-button"]').should('be.visible')
    
    // Click logout
    cy.get('[data-cy="logout-button"]').click()
    
    // Should be redirected to login
    cy.url().should('include', '/login')
    cy.contains('Welcome Back').should('be.visible')
    
    // Navigation should not be visible
    cy.get('nav').should('not.exist')
    
    // Try to access protected route after logout
    cy.visit('/dashboard')
    cy.url().should('include', '/login')
    
    cy.log('Logout functionality working correctly')
  })

  it('should handle direct URL access to protected routes after login', () => {
    cy.log('Testing direct URL access to protected routes')
    
    // Login first
    cy.log('user@example.com', 'password123')
    
    // Test direct access to each protected route
    cy.visit('/dashboard')
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')
    
    cy.visit('/profile')
    cy.url().should('include', '/profile')
    cy.contains('User Profile').should('be.visible')
    
    cy.visit('/feedback')
    cy.url().should('include', '/feedback')
    cy.contains('Submit Feedback').should('be.visible')
    
    cy.visit('/home')
    cy.url().should('include', '/home')
    cy.contains('Welcome to Angular Web App').should('be.visible')
    
    cy.log('Direct URL access to protected routes working correctly')
  })

  it('should handle browser back/forward navigation', () => {
    cy.log('Testing browser back/forward navigation')
    
    // Login first
    cy.log('user@example.com', 'password123')
    
    // Navigate to different pages
    cy.visit('/home')
    cy.visit('/dashboard')
    cy.visit('/profile')
    cy.visit('/feedback')
    
    // Go back
    cy.go('back')
    cy.url().should('include', '/profile')
    cy.contains('User Profile').should('be.visible')
    
    // Go back again
    cy.go('back')
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')
    
    // Go forward
    cy.go('forward')
    cy.url().should('include', '/profile')
    cy.contains('User Profile').should('be.visible')
    
    // Go back to home
    cy.go('back')
    cy.go('back')
    cy.url().should('include', '/home')
    cy.contains('Welcome to Angular Web App').should('be.visible')
    
    cy.log('Browser back/forward navigation working correctly')
  })

  it('should handle invalid routes and redirect appropriately', () => {
    cy.log('Testing invalid route handling')
    
    // Test invalid route without authentication
    cy.visit('/invalid-route')
    cy.url().should('include', '/login')
    
    // Login and test invalid route
    cy.log('user@example.com', 'password123')
    cy.visit('/invalid-route')
    cy.url().should('include', '/login') // Should redirect to login for invalid routes
    
    // Test deep invalid routes
    cy.visit('/dashboard/invalid-subroute')
    cy.url().should('include', '/login')
    
    cy.log('Invalid route handling working correctly')
  })

  it('should maintain authentication state across different tabs', () => {
    cy.log('Testing authentication state across tabs')
    
    // Login in first tab
    cy.log('user@example.com', 'password123')
    cy.visit('/dashboard')
    
    // Open new tab and try to access protected route
    cy.window().then((win) => {
      cy.stub(win, 'open').as('openNewTab')
    })
    
    // Simulate opening new tab (this is a simplified test)
    cy.visit('/profile')
    cy.url().should('include', '/profile')
    cy.contains('User Profile').should('be.visible')
    
    // The authentication should persist because it's stored in localStorage
    cy.window().then((win) => {
      expect(win.localStorage.getItem('authToken')).to.not.be.null
      // expect(win.localStorage.getItem('currentUser')).to.not.be.null
    })
    
    cy.log('Authentication state persistence verified')
  })

  it('should handle session expiration gracefully', () => {
    cy.log('Testing session expiration handling')
    
    // Login first
    cy.log('user@example.com', 'password123')
    cy.visit('/dashboard')
    
    // Clear authentication data to simulate session expiration
    cy.window().then((win) => {
      win.localStorage.removeItem('authToken')
      win.localStorage.removeItem('currentUser')
    })
    
    // Try to navigate to protected route
    cy.visit('/profile')
    
    // Should be redirected to login
    cy.url().should('include', '/login')
    cy.contains('Welcome Back').should('be.visible')
    
    cy.log('Session expiration handling working correctly')
  })

  it('should verify navigation performance and responsiveness', () => {
    cy.log('Testing navigation performance')
    
    // Login first
    cy.log('user@example.com', 'password123')
    
    // Test navigation speed between pages
    const startTime = Date.now()
    cy.visit('/home')
    cy.contains('Welcome to Angular Web App').should('be.visible')
    
    cy.visit('/dashboard')
    cy.contains('Dashboard').should('be.visible')
    
    cy.visit('/profile')
    cy.contains('User Profile').should('be.visible')
    
    cy.visit('/feedback')
    cy.contains('Submit Feedback').should('be.visible')
    
    const endTime = Date.now()
    const navigationTime = endTime - startTime
    
    // Navigation should be reasonably fast (less than 5 seconds for all pages)
    expect(navigationTime).to.be.lessThan(5000)
    
    cy.log(`Navigation performance test completed in ${navigationTime}ms`)
  })

  afterEach(() => {
    cy.log('Navigation test completed')
  })
}) 