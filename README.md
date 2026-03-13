# Wahed Pricing Page Automation – Playwright

## Overview

This repository contains automated UI tests for the ** Pricing Page**.

The objective of this project is to verify that the pricing page loads correctly and that key UI sections and elements are displayed as expected.

The tests are implemented using **Playwright with TypeScript** and structured to promote **reusability, maintainability, and scalability**.

---

# Tech Stack

* Playwright
* TypeScript
* Node.js
* Playwright HTML Reporter

---

# Framework Design

The project follows a **clean and modular structure** to promote maintainability and easy addition of new test scenarios.

Key principles followed:

* Reusable helper utilities
* Separation of test logic and utilities
* Clean and readable test cases
* Minimal duplication of code

Project structure:

```
project-root
│
├─ tests
│   └ page.content.verify.spec.ts
│
├─ utils
│   └ helpers.ts
│
├─ playwright.config.ts
└ README.md
```

### Tests Folder

Contains all Playwright test files.

### Utils Folder

Contains reusable helper functions used across tests such as:

* scrollToElement()
* scrollToBottom()
* scrollToTop()

These utilities help reduce duplicate logic and improve test readability.

### Playwright Configuration

Central configuration for:

* Browser setup
* Test execution settings
* Reporting
* Base URL

---

# Test Coverage

The implemented tests verify **page content and UI elements** for the following sections:

### 1. Navigation Bar

Verifies that the navigation bar loads correctly and contains:

* Wahed logo
* Navigation links
* International selector
* "Get the App" button

---

### 2. Transparent Pricing Section

Validates the presence of:

* Pricing header
* Key pricing information
* Supporting text elements
* Fee related labels

---

### 3. FAQ Section

Verifies:

* FAQ questions are visible
* FAQ content is present

---

### 4. Start Your Journey Section

Verifies:

* Section title
* Description text
* App store badges

---

### 5. Footer Section

Verifies:

* Contact information
* Legal links
* Social icons
* Company details

---

# Note Regarding Task 2 – Pricing Calculator Verification

The assignment specifies verification of a **Transparent Pricing Calculator** with the following elements:

* Investment amount input
* Portfolio strategy tabs
* Include pension checkbox
* Annual fee calculations

However, during implementation it was observed that:

* The **current UI of the pricing page differs from the UI described in the assignment**
* The **calculator elements mentioned in the assignment were not present or behaved differently**

Because of this mismatch, the exact verification scenarios listed in the assignment could not be reliably automated.

To ensure quality of the solution within the time constraint, the implementation focused on **completing the Page Content Verification (Task 1) thoroughly while maintaining a clean and scalable framework structure**.

The framework is designed so that **calculator tests can easily be added if the correct UI specifications are available**.

---

# Installation

Clone the repository:

```
git clone <repository-url>
cd <repository-name>
```

Install dependencies:

```
npm install
```

---

# Running Tests

Run all tests:

```
npx playwright test
```

Run tests in headed mode:

```
npx playwright test --headed
```

Run a specific test file:

```
npx playwright test tests/page.content.verify.spec.ts
```

---

# View Test Report

Playwright generates an HTML report after test execution.

Open report:

```
npx playwright show-report
```

---

# Design Considerations

The framework was designed to follow these principles:

### Reusability

Reusable helper functions are used for common operations such as scrolling.

### Separation of Concerns

Test files contain only test logic and assertions, while helper functions are kept in the utilities folder.

### Scalability

New test scenarios can easily be added without modifying existing code.

---

# Future Improvements

If more time were available or if calculator requirements were clarified, the following enhancements could be added:

* Pricing calculator validation tests
* Data-driven testing for fee calculation scenarios
* Page Object Model implementation
* Cross-browser testing
* CI integration
