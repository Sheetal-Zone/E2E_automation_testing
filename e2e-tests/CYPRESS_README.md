# Cypress E2E Testing Documentation

This document provides comprehensive information about the Cypress End-to-End (E2E) testing setup for the Angular web application.

## Table of Contents

- [Cypress E2E Testing Documentation](#cypress-e2e-testing-documentation)
  - [Overview](#overview)
  - [Test Structure](#test-structure)
  - [Custom Commands](#custom-commands)
  - [Test Categories](#test-categories)
  - [Running Tests](#running-tests)
  - [Node.js Test Scripts](#nodejs-test-scripts)
  - [Configuration](#configuration)
  - [Test Data](#test-data)
  - [Best Practices](#best-practices)
  - [Debugging](#debugging)
  - [Continuous Integration](#continuous-integration)
  - [Troubleshooting](#troubleshooting)
  - [Reporting](#reporting)
  - [Maintenance](#maintenance)
  - [Conclusion](#conclusion)

## Overview

The E2E testing suite covers all major functionality of the Angular application including:
- **Login Authentication** - Valid/invalid credentials, form validation, success/failure scenarios
- **Form Submission** - Feedback form validation, submission, API calls, success/failure handling
- **Button Click & API Response** - "Get Profile" button functionality, API calls, data rendering
- **Navigation** - Route protection, navigation between pages, authentication guards
- **API Response Validation** - Response structure validation, error handling, various HTTP status codes

## Test Structure

```
cypress/
├── e2e/
│   ├── login.cy.ts                    # Login functionality tests
│   ├── feedback-form.cy.ts            # Feedback form tests
│   ├── api-button-click.cy.ts         # API button click tests
│   ├── navigation.cy.ts               # Navigation and routing tests
│   └── api-response-validation.cy.ts  # API response validation tests
├── support/
│   ├── e2e.ts                         # Global configuration
│   └── commands.ts                    # Custom Cypress commands
└── fixtures/                          # Test data files (if needed)
```

## Custom Commands

The testing suite includes several custom commands for common operations:

### `cy.login(email, password)`
Logs in with provided credentials and verifies successful login.

```typescript
cy.login('user@example.com', 'password123')
```

### `cy.logout()`
Logs out the current user and verifies redirect to login page.

```typescript
cy.logout()
```

### `cy.navigateToProtectedRoute(route)`
Attempts to navigate to a protected route and verifies redirect to login.

```typescript
cy.navigateToProtectedRoute('/dashboard')
```

### `cy.waitForApiResponse(alias)`
Waits for a specific API response and logs the step.

```typescript
cy.waitForApiResponse('@getUserProfile')
```

### `cy.logStep(message)`
Logs a test step with timestamp for better debugging.

```typescript
cy.logStep('Filling login form')
```

## Test Categories

### 1. Login Tests (`login.cy.ts`)

**Coverage:**
- Form element validation
- Input field validation (email format, password length)
- Invalid credentials handling
- Valid credentials login (user and admin)
- Network error handling
- Form data clearing after login

**Key Test Scenarios:**
- Empty form submission
- Invalid email format
- Short password
- Wrong credentials
- Successful login with user/admin accounts
- API error simulation
- Form reset verification

### 2. Feedback Form Tests (`feedback-form.cy.ts`)

**Coverage:**
- Form element validation
- Input field validation
- Star rating functionality
- Form submission with valid data
- API error handling
- Response structure validation
- Submitted feedback display

**Key Test Scenarios:**
- Required field validation
- Email format validation
- Minimum length requirements
- Star rating selection
- Successful form submission
- API error simulation
- Response structure validation
- Form reset after submission

### 3. API Button Click Tests (`api-button-click.cy.ts`)

**Coverage:**
- Dashboard display verification
- "Get Profile" button functionality
- Loading state handling
- API response display
- Error handling
- Multiple API calls
- Console logging verification

**Key Test Scenarios:**
- Button visibility and functionality
- Loading state during API calls
- Successful data fetch and display
- API error handling
- Response structure validation
- Network timeout handling
- Multiple profile fetches
- Malformed response handling

### 4. Navigation Tests (`navigation.cy.ts`)

**Coverage:**
- Route protection without authentication
- Navigation between pages when authenticated
- Active navigation link highlighting
- Navigation state persistence
- Logout functionality
- Direct URL access
- Browser back/forward navigation
- Invalid route handling

**Key Test Scenarios:**
- Protected route access without login
- Navigation between all pages
- Active link highlighting
- Page refresh state persistence
- Logout and redirect
- Direct URL access to protected routes
- Browser navigation history
- Invalid route handling

### 5. API Response Validation Tests (`api-response-validation.cy.ts`)

**Coverage:**
- Login API response structure
- Feedback submission API response
- User profile API response
- Missing required fields handling
- Malformed data types
- Different HTTP status codes
- Empty/null data handling
- Large payload handling
- Special characters and encoding
- Response headers validation

**Key Test Scenarios:**
- Response structure validation
- Required field presence
- Data type validation
- HTTP status code handling (400, 401, 403, 404, 500)
- Empty/null data scenarios
- Large data payloads
- Special character handling
- Response headers verification

## Running Tests

### Prerequisites
1. Ensure the Angular application is running: `npm start`
2. The application should be accessible at `http://localhost:4200`

### Available Scripts

```bash
# Run all E2E tests
npm run e2e:all

# Run specific test suites
npm run e2e:login          # Login tests only
npm run e2e:feedback       # Feedback form tests only
npm run e2e:api           # API button click tests only
npm run e2e:navigation    # Navigation tests only
npm run e2e:validation    # API response validation tests only

# Open Cypress Test Runner (interactive mode)
npm run e2e:open

# Run all tests in headless mode
npm run e2e
```

### Individual Test Execution

```bash
# Run a specific test file
npx cypress run --spec "cypress/e2e/login.cy.ts"

# Run tests with specific browser
npx cypress run --browser chrome

# Run tests with video recording
npx cypress run --record

# Run tests with specific configuration
npx cypress run --config baseUrl=http://localhost:4200
```

## Node.js Test Scripts

In addition to the Cypress scripts, there are also Node.js scripts for running tests:

- **`npm run test:all`**: Executes the `test-all.js` script, which runs all Cypress tests.
- **`npm run test:simple`**: Executes the `test-simple.js` script, which runs a subset of simple tests.
- **`npm run test:final`**: Executes the `test-final.js` script, which runs the final set of tests.

These scripts provide an alternative way to run the test suites and can be customized for specific testing scenarios.

## Configuration

### Cypress Configuration (`cypress.config.ts`)

```typescript
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000
  }
})
```

### Key Configuration Options:
- **baseUrl**: Application URL for testing
- **viewportWidth/Height**: Browser viewport dimensions
- **video**: Disabled to reduce test execution time
- **screenshotOnRunFailure**: Automatically captures screenshots on test failures
- **defaultCommandTimeout**: Maximum time to wait for commands
- **requestTimeout**: Maximum time to wait for API requests
- **responseTimeout**: Maximum time to wait for API responses

## Test Data

### Demo Credentials
The application uses mock authentication with the following demo credentials:

**User Account:**
- Email: `user@example.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

### Mock API Responses
Tests use intercepted API calls with mock responses to ensure consistent testing:

```typescript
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
```

## Best Practices

### 1. Test Organization
- Each test file focuses on a specific functionality
- Tests are organized by user workflows
- Clear test descriptions and step logging

### 2. Data Attributes
- All interactive elements use `data-cy` attributes for reliable selection
- Consistent naming convention for data attributes

### 3. API Interception
- All API calls are intercepted to ensure consistent testing
- Mock responses simulate real API behavior
- Error scenarios are tested with different status codes

### 4. Error Handling
- Tests verify both success and failure scenarios
- Error messages are validated for user feedback
- Network errors and timeouts are tested

### 5. Performance
- Tests include performance validation
- Large data payloads are tested
- Navigation speed is measured

## Debugging

### Console Logging
Tests include comprehensive console logging for debugging:

```typescript
cy.logStep('Starting login test')
cy.logStep('Filling login form')
cy.logStep('Login successful')
```

### Screenshots
Screenshots are automatically captured on test failures and saved to `cypress/screenshots/`.

### Video Recording
Enable video recording by setting `video: true` in `cypress.config.ts`.

### Debug Mode
Use `cy.debug()` or `cy.pause()` in tests for interactive debugging:

```typescript
cy.get('[data-cy="login-button"]').click()
cy.pause() // Pauses test execution for manual inspection
```

## Continuous Integration

### GitHub Actions Example
```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm start &
      - run: npm run e2e:all
        wait-on: 'http://localhost:4200'
```

## Troubleshooting

### Common Issues

1. **Application Not Running**
   - Ensure `npm start` is running
   - Verify application is accessible at `http://localhost:4200`

2. **Element Not Found**
   - Check if `data-cy` attributes are present
   - Verify element visibility and timing

3. **API Interception Issues**
   - Ensure correct URL patterns in `cy.intercept()`
   - Check alias names match `cy.wait()` calls

4. **Test Timeouts**
   - Increase timeout values in configuration
   - Check for slow API responses or UI rendering

### Debug Commands
```bash
# Run tests with debug output
DEBUG=cypress:* npm run e2e

# Run specific test with verbose output
npx cypress run --spec "cypress/e2e/login.cy.ts" --headed
```

## Reporting

### Test Results
Cypress provides detailed test results including:
- Pass/fail status for each test
- Execution time
- Screenshots on failure
- Console logs
- Network requests

### Custom Reports
Integrate with reporting tools like:
- Mochawesome
- Allure
- JUnit XML

## Maintenance

### Regular Updates
- Update Cypress version regularly
- Review and update test selectors when UI changes
- Maintain mock API responses
- Update test data as needed

### Test Maintenance
- Remove obsolete tests
- Update test descriptions
- Refactor common test patterns
- Optimize test execution time

## Conclusion

This E2E testing suite provides comprehensive coverage of the Angular application's functionality, ensuring reliable testing of user workflows, API interactions, and error handling scenarios. The tests are designed to be maintainable, readable, and provide valuable feedback for development and quality assurance processes.
